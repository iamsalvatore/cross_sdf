# CrossSDF: 3D Reconstruction of Thin Structures From Cross-Sections

![Pulmonary vessels reconstructed by CrossSDF and three other methods, next to the ground truth](assets/images/comparison.webp)

[Project page](https://salvatoreesposito.com/cross_sdf/) · [Paper](https://arxiv.org/abs/2412.04120) · CVPR 2025

Thomas Walker\*, Salvatore Esposito\*, Daniel Rebain, Amir Vaxman, Arno Onken, Changjian Li, Oisin Mac Aodha
(\*equal contribution)

CrossSDF reconstructs a 3D shape from a set of 2D cross-sections, such as the outlines of blood vessels in the
slices of a CT scan. It trains a neural network to represent the signed distance to the surface, and it recovers
thin parts that earlier methods break or merge.

This repository contains the **meshes of our evaluation** and the project page. The training code is not released.

## How it works

![Cross-sections, adaptive sampling, hybrid encoding, SDF network, losses and the resulting distance field](assets/images/method.webp)

**1. Adaptive sampling.** Points drawn uniformly on a slice rarely fall inside a thin vessel. We therefore sample
the inside of every contour until it holds enough points, however small it is.

**2. Hybrid encoding.** A hash grid captures fine detail, but it leaves creases at the borders of its cells. We
combine it with random Fourier features, which keep the surface smooth between slices.

**3. Symmetric difference loss.** The distance measured within a slice differs from the distance in 3D. We use the
2D distances only on the contour and where the network confuses inside and outside, which avoids staircase artifacts.

## Dataset

![The twelve meshes of the dataset](assets/images/dataset.jpg)

There are 12 meshes in two groups. The six thin structures are vessels from the
[Vascular Model Repository](https://www.vascularmodel.org/), and the six thick structures were used by
[OReX](https://arxiv.org/abs/2211.12886).

| File in `data/thin_structures/` | Name in the paper | Faces | Size |
|---|---|---|---|
| `pulmonary_vascular_tree.stl` | Alveolis | 2,012,700 | 101 MB |
| `cerebral_arteries.stl` | Cerebral | 149,994 | 7 MB |
| `coronary_arteries_v1.stl` | Coronaries | 256,354 | 13 MB |
| `coronary_arteries_v2.stl` | Coro | 203,868 | 10 MB |
| `heart.stl` | Heart | 319,362 | 16 MB |
| `pulmonary_arteries.stl` | Pulmonary | 172,724 | 9 MB |

| File in `data/thick_structures/` | Name in the paper | Faces | Size |
|---|---|---|---|
| `armadillo.stl` | Armadillo | 86,482 | 4 MB |
| `brain.stl` | Brain | 385,004 | 19 MB |
| `eight.stl` | Eight | 11,092 | 1 MB |
| `hand.stl` | Hand | 25,000 | 1 MB |
| `mammoth.stl` | Elephant | 26,738 | 1 MB |
| `ok.stl` | not in the tables | 24,996 | 1 MB |

The Balloon Dog of the paper is not included. All meshes are binary STL files, centred at the origin and scaled to
fit into the cube from -1 to 1. [`data/DATA_FORMAT.md`](data/DATA_FORMAT.md) lists the measured properties of every
mesh.

### Download

```bash
git clone --depth 1 https://github.com/iamsalvatore/cross_sdf.git
```

`--depth 1` skips the older versions of the files, which makes the download smaller.

### Cut a mesh into cross-sections

The paper uses 75 to 100 cross-sections for each thin structure and 25 for each thick one. This example cuts a mesh
with parallel planes (`pip install "trimesh[easy]"`):

```python
import numpy as np
import trimesh

mesh = trimesh.load("data/thin_structures/cerebral_arteries.stl")
low, high = mesh.bounds[:, 2]
heights = np.linspace(low, high, 77)[1:-1]  # 75 planes

for height in heights:
    section = mesh.section(plane_origin=[0, 0, height], plane_normal=[0, 0, 1])
    contours = section.discrete  # closed 3D polylines
```

The exact planes of the paper are not part of the dataset, so results on your own planes can differ slightly from
the published ones.

## Results

Chamfer distance to the ground truth ×100 for parallel cross-sections, where lower is better (Table 1 of the paper).
The number of cross-sections is given in parentheses.

| Method | Alveolis (100) | Cerebral (75) | Coronaries (75) | Coro (75) | Heart (100) | Pulmonary (75) |
|---|---|---|---|---|---|---|
| **CrossSDF (ours)** | **0.35** | **0.24** | **0.28** | **0.21** | **0.38** | **0.24** |
| Screened Poisson | 0.44 | 0.39 | 0.46 | 1.3 | 1.0 | 0.52 |
| POCO | 4.1 | 0.36 | 1.1 | 1.1 | 2.7 | 2.4 |
| OReX | 3.6 | 12 | 10 | 0.48 | 4.6 | 12 |
| Neural-IMLS | 13 | 14 | 19 | 9 | 19 | 15 |

The paper also reports cross-sections at mixed angles, the thick structures, Hausdorff distances, the number of
connected pieces, and real CT scans.

## Limitations

CrossSDF cannot recover a shape accurately from very few cross-sections. It is trained separately for every shape,
which took from 20 minutes to 5 hours on an NVIDIA RTX 4090.

## Citation

If you use the dataset or build on the method, please cite our paper:

```bibtex
@inproceedings{walker2025crosssdf,
  title     = {{CrossSDF}: 3D Reconstruction of Thin Structures From Cross-Sections},
  author    = {Walker, Thomas and Esposito, Salvatore and Rebain, Daniel and Vaxman, Amir
               and Onken, Arno and Li, Changjian and Mac Aodha, Oisin},
  booktitle = {Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},
  year      = {2025}
}
```

Please also cite the source of the meshes you use, the
[Vascular Model Repository](https://www.vascularmodel.org/) or [OReX](https://arxiv.org/abs/2211.12886).

## License

The dataset is provided for non-commercial research use only. The terms of the Vascular Model Repository and OReX
apply to the meshes that come from them.

## Contact

Salvatore Esposito ([salvatore.esp95@gmail.com](mailto:salvatore.esp95@gmail.com)) and Thomas Walker
([thomas.walker@ed.ac.uk](mailto:thomas.walker@ed.ac.uk))
