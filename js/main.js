"use strict";

const MAX_DRIFT = 0.08; // seconds

/** Plays a video only while it is visible, or leaves playback to the visitor who prefers less motion. */
function managePlayback(videos) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (const video of videos) {
      video.autoplay = false;
      video.pause();
      video.controls = true;
    }
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) target.play().catch(() => {});
      else target.pause();
    }
  });
  for (const video of videos) observer.observe(video);
}

/** Keeps the videos of a group at the same frame, so that all methods show the same view. */
function synchronise(group) {
  const videos = [...group.querySelectorAll("video")];
  setInterval(() => {
    const playing = videos.filter((video) => !video.paused && video.readyState >= 2);
    const [leader, ...others] = playing;
    if (!leader) return;
    for (const video of others) {
      const drift = Math.abs(video.currentTime - leader.currentTime);
      if (Math.min(drift, leader.duration - drift) > MAX_DRIFT) video.currentTime = leader.currentTime;
    }
  }, 1000);
}

/** Shows a button that copies the text of the element it names. */
function enableCopy(button) {
  if (!navigator.clipboard) return;
  button.hidden = false;
  button.addEventListener("click", async () => {
    await navigator.clipboard.writeText(document.getElementById(button.dataset.copy).textContent);
    button.textContent = "Copied";
    setTimeout(() => { button.textContent = "Copy"; }, 2000);
  });
}

managePlayback(document.querySelectorAll("video"));
document.querySelectorAll("[data-synchronised]").forEach(synchronise);
document.querySelectorAll("[data-copy]").forEach(enableCopy);
