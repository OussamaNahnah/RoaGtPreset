# Algorithm for creating goal transitions

A **local configuration** contains the robots’ positions and colors, together with the walls they can see. A wall is visible if its distance from at least one robot is at most the visibility range `v`.

An **eligible cell** is an interior cell of a goal’s bounding box. Border cells and cells with an uncolored exclusion point are skipped.

## 1. Compare each end with every goal’s start

For each source goal `Gi` and destination goal `Gj`, compare the original end of `Gi` with the start of `Gj`. Include the case where `Gi` and `Gj` are the same goal.

For each comparison, try the four quarter-turn rotations and the translations that align the robots. Apply the same transformation to the destination’s robots, walls, bounding box, and excluded cells. Accept the comparison if one alignment meets both conditions:

1. **The local configurations match.** Robot positions, robot colors, and visible walls coincide.
2. **The declared walls are consistent.** Check each axis separately.
   - If both goals declare a wall on the axis, the two walls must coincide.
   - If exactly one goal declares a wall on the axis, check the box of the goal without that wall. Every eligible cell in that box must be farther than `v` from the wall.
   - If neither goal declares a wall on the axis, the axis passes.

## 2. Draw the arrow

Draw a solid arrow from `Gi` to `Gj` if the original end matches.
