# Data format

All meshes are binary STL files with single-precision coordinates.

- **Position:** the mean of the vertices lies at the origin.
- **Scale:** every mesh fits into the cube from -1 to 1. The largest coordinate is about 0.91. The original size in
  millimetres is not stored.
- **Orientation:** face normals point outwards. The upward direction differs between meshes.

STL files repeat the corners of every triangle. The vertex counts below are those after merging equal corners, which
`trimesh.load` does by default.

## Thin structures

| File | Vertices | Faces | Closed surface |
|---|---|---|---|
| `pulmonary_vascular_tree.stl` | 1,006,352 | 2,012,700 | yes |
| `cerebral_arteries.stl` | 74,999 | 149,994 | yes |
| `coronary_arteries_v1.stl` | 128,181 | 256,354 | yes |
| `coronary_arteries_v2.stl` | 101,936 | 203,868 | yes |
| `heart.stl` | 159,677 | 319,362 | yes |
| `pulmonary_arteries.stl` | 86,364 | 172,724 | yes |

`coronary_arteries_v1.stl` consists of three separate pieces, and the other vessels are connected.

## Thick structures

| File | Vertices | Faces | Closed surface |
|---|---|---|---|
| `armadillo.stl` | 43,243 | 86,482 | yes |
| `brain.stl` | 192,561 | 385,004 | no |
| `eight.stl` | 5,544 | 11,092 | yes |
| `hand.stl` | 12,492 | 25,000 | yes |
| `mammoth.stl` | 13,371 | 26,738 | yes |
| `ok.stl` | 12,498 | 24,996 | yes |

`brain.stl` has open edges, so methods that need a closed surface may have to repair it first. The other meshes are
closed.
