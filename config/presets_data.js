const exec_2r_3c_v1_1 = {
  "environment": "rectangle",
  "number_of_robots": 2,
  "number_of_colors": 3,
  "visibility_range": 1,
  "all_color_letters": [
    ["F", 255],
    ["L", 16711680],
    ["R", 32768]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": true,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size":[-4,4,-4,4],"obstacles":null}],
  "goals": [
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["R", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", 0, 0], ["L", 1, 0]],
      "targets": [[4, [["F", 1, 1], ["R", 0, 1]], [], [["-", 2, 1], ["-", 2, 0]]]],
      "boundary": [-1, 4, -1, 2],
      "wall": [3, null]
    },
    {
      "initial_positions": [["F", 0, 0], ["R", 1, 0]],
      "targets": [[4, [["L", 0, -1], ["F", 1, -1]], [], [["-", 2, -1], ["-", 2, 0]]]],
      "boundary": [-1, 4, -2, 1],
      "wall": [3, null]
    },
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["F", 0, 0], ["L", 1, 0]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["R", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -2, 1],
      "wall": [null, -1]
    },
    {
      "initial_positions": [["F", -2, 0], ["R", -1, 0]],
      "targets": [[4, [["F", -1, 1], ["R", -2, 1]], [], [["-", 0, 1], ["-", 0, 0]]]],
      "boundary": [-3, 2, -2, 2],
      "wall": [1, -1]
    },
    {
      "initial_positions": [["F", 2, 0], ["R", 1, 0]],
      "targets": [[4, [["F", 1, 1], ["L", 2, 1]], [], [["-", 0, 1], ["-", 0, 0]]]],
      "boundary": [-3, 3, -1, 3],
      "wall": [-1, 2]
    },
    {
      "initial_positions": [["F", -2, 0], ["L", -1, 0]],
      "targets": [[4, [["L", -2, -1], ["F", -1, -1]], [], [["-", 0, -1], ["-", 0, 0]]]],
      "boundary": [-3, 2, -2, 2],
      "wall": [1, 1]
    },
    {
      "initial_positions": [["F", 0, 0], ["L", -1, 0]],
      "targets": [[4, [["R", 0, -1], ["F", -1, -1]], [], [["-", -2, -1], ["-", -2, 0]]]],
      "boundary": [-4, 1, -3, 1],
      "wall": [-3, -2]
    }
  ]
};

const exec_2r_2c_v2_2 = {
  "environment": "rectangle",
  "number_of_robots": 2,
  "number_of_colors": 2,
  "visibility_range": 2,
  "all_color_letters": [
    ["F", 255],
    ["L", 16711680]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": true,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size": [-7, 7, -7, 7], "obstacles": null, "initial_configurations": []}],
  "goals": [
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["F", 0, 0], ["L", 1, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["L", 0, 0], ["F", -2, 0]],
      "targets": [[1, [["L", 1, 0], ["F", -1, 0]], [], []]],
      "boundary": [-3, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["L", 0, 0], ["F", -2, 0]],
      "targets": [[1, [["L", 1, 0], ["F", -1, 0]], [], []]],
      "boundary": [-3, 2, -1, 1],
      "wall": [null, -2]
    },
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["F", 0, 0], ["L", 1, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, 2]
    },
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -3, 1],
      "wall": [null, -2]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 1, 0]],
      "targets": [[1, [["L", 2, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 3, -2, 1],
      "wall": [null, -1]
    },
    {
      "initial_positions": [["L", 1, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 2, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 3, -1, 1],
      "wall": [null, 2]
    },
    {
      "initial_positions": [["L", 1, 0], ["F", 0, 0]],
      "targets": [[1, [["L", 2, 0], ["F", 1, 0]], [], []]],
      "boundary": [-1, 3, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["L", 1, 1], ["F", 3, 1]],
      "targets": [[2, [["F", -1, 1], ["F", 1, 1]], [], []], [1, [["L", 1, 0], ["F", -1, 0]], [], []], [2, [["F", 1, 0], ["L", 3, 0]], [], []]],
      "boundary": [-3, 4, -1, 3],
      "wall": [-2, 2]
    },
    {
      "initial_positions": [["F", 2, 0], ["L", 1, 0]],
      "targets": [[2, [["F", -1, 0], ["F", 0, 0]], [], []], [1, [["L", 0, 1], ["F", -1, 1]], [], []], [2, [["L", 2, 1], ["F", 1, 1]], [], []]],
      "boundary": [-3, 3, -2, 2],
      "wall": [-2, -1]
    },
    {
      "initial_positions": [["F", -2, 0], ["L", -1, 0]],
      "targets": [[3, [["F", 1, 0], ["L", 1, 1]], [], [["*", 1, 0]]], [4, [["F", -1, 1], ["L", -3, 1]], [["-", -3, 0], ["-", -2, 0], ["-", -1, 0], ["-", 0, 0]], [["*", -1, 1], ["*", 0, 1], ["*", 1, 1]]]],
      "boundary": [-4, 3, -1, 2],
      "wall": [2, -2]
    },
    {
      "initial_positions": [["F", -2, 0], ["L", 0, 0]],
      "targets": [[3, [["L", 2, -1], ["F", 1, 0]], [], [["-", 2, 0]]], [1, [["F", 2, 0], ["L", 1, -1]], [], []], [3, [["F", 0, -1], ["L", -1, -1]], [["-", 0, 0], ["-", -1, 0], ["-", 1, 0]], [["*", 0, -1]]]],
      "boundary": [-3, 4, -2, 1],
      "wall": [3, null]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[3, [["F", 2, 0], ["L", 2, 1]], [], [["*", 2, 0]]], [4, [["F", 0, 1], ["L", -2, 1]], [["-", 1, 0], ["-", 0, 0], ["-", -1, 0], ["-", -2, 0]], [["*", 1, 1], ["*", 0, 1], ["F", 2, 1]]]],
      "boundary": [-3, 4, -1, 2],
      "wall": [3, null]
    },
    {
      "initial_positions": [["F", -2, 0], ["L", 0, 0]],
      "targets": [[3, [["L", 2, -1], ["F", 1, 0]], [], [["-", 2, 0]]], [1, [["F", 2, 0], ["L", 1, -1]], [], []], [3, [["F", 0, -1], ["L", -1, -1]], [["-", 0, 0], ["-", 1, 0], ["-", -1, 0]], [["*", 0, -1]]]],
      "boundary": [-3, 4, -2, 1],
      "wall": [3, -3]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[3, [["F", 2, 0], ["L", 2, 1]], [], [["*", 2, 0]]], [4, [["F", 0, 1], ["L", -2, 1]], [["-", 1, 0], ["-", 0, 0], ["-", -1, 0], ["-", -2, 0]], [["*", 0, 1], ["*", 1, 1], ["F", 2, 1]]]],
      "boundary": [-3, 4, -1, 2],
      "wall": [3, 3]
    },
    {
      "initial_positions": [["F", -2, 0], ["L", 0, 0]],
      "targets": [[3, [["L", 2, -1], ["F", 1, 0]], [], [["-", 2, 0]]], [1, [["F", 2, 0], ["L", 1, -1]], [], []], [3, [["F", 0, -1], ["L", -1, -1]], [["-", 0, 0], ["-", 1, 0], ["-", -1, 0]], [["*", 0, -1]]]],
      "boundary": [-3, 4, -2, 1],
      "wall": [3, -2]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[3, [["F", 2, 0], ["L", 2, 1]], [], [["*", 2, 0]]], [4, [["F", 0, 1], ["L", -2, 1]], [["-", 1, 0], ["-", 0, 0], ["-", -1, 0], ["-", -2, 0]], [["*", 1, 1], ["*", 0, 1], ["F", 2, 1]]]],
      "boundary": [-3, 4, -1, 2],
      "wall": [3, 2]
    },
    {
      "initial_positions": [["F", -2, 0], ["L", 0, 0]],
      "targets": [[3, [["F", 1, 0], ["L", 2, -1]], [], [["-", 2, 0]]], [1, [["L", 1, -1], ["F", 2, 0]], [], []], [3, [["L", -1, -1], ["F", 0, -1]], [["-", -1, 0], ["-", 0, 0], ["-", 1, 0]], [["*", 0, -1]]]],
      "boundary": [-3, 4, -2, 1],
      "wall": [3, 2]
    }
  ]
};


const exec_2r_2c_v2_4 = {
  "environment": "rectangle",
  "number_of_robots": 2,
  "number_of_colors": 2,
  "visibility_range": 2,
  "all_color_letters": [
    ["F", 255],
    ["L", 16711680]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": false,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size": [-7, 7, -7, 7], "obstacles": null, "initial_configurations": []}],
  "goals": [
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["F", 0, 0], ["L", 1, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["L", 0, 0], ["F", -2, 0]],
      "targets": [[1, [["L", 1, 0], ["F", -1, 0]], [], []]],
      "boundary": [-3, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["L", 0, 0], ["F", -2, 0]],
      "targets": [[1, [["L", 1, 0], ["F", -1, 0]], [], []]],
      "boundary": [-3, 2, -1, 1],
      "wall": [null, -2]
    },
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["F", 0, 0], ["L", 1, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, 2]
    },
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -3, 1],
      "wall": [null, -2]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 1, 0]],
      "targets": [[1, [["L", 2, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 3, -2, 1],
      "wall": [null, -1]
    },
    {
      "initial_positions": [["L", 1, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 2, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 3, -1, 1],
      "wall": [null, 2]
    },
    {
      "initial_positions": [["L", 1, 0], ["F", 0, 0]],
      "targets": [[1, [["L", 2, 0], ["F", 1, 0]], [], []]],
      "boundary": [-1, 3, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["L", 1, 1], ["F", 3, 1]],
      "targets": [[2, [["F", -1, 1], ["F", 1, 1]], [], []], [1, [["L", 1, 0], ["F", -1, 0]], [], []], [2, [["F", 1, 0], ["L", 3, 0]], [], []]],
      "boundary": [-3, 4, -1, 3],
      "wall": [-2, 2]
    },
    {
      "initial_positions": [["F", 2, 0], ["L", 1, 0]],
      "targets": [[2, [["F", -1, 0], ["F", 0, 0]], [], []], [1, [["L", 0, 1], ["F", -1, 1]], [], []], [2, [["L", 2, 1], ["F", 1, 1]], [], []]],
      "boundary": [-3, 3, -2, 2],
      "wall": [-2, -1]
    },
    {
      "initial_positions": [["F", -2, 0], ["L", -1, 0]],
      "targets": [[3, [["F", 1, 0], ["L", 1, 1]], [], [["*", 1, 0]]], [4, [["F", -1, 1], ["L", -3, 1]], [["-", -3, 0], ["-", -2, 0], ["-", -1, 0], ["-", 0, 0]], [["*", -1, 1], ["*", 0, 1], ["*", 1, 1]]]],
      "boundary": [-4, 3, -1, 2],
      "wall": [2, -2]
    },
    {
      "initial_positions": [["F", -2, 0], ["L", 0, 0]],
      "targets": [[3, [["L", 2, -1], ["F", 1, 0]], [], [["-", 2, 0]]], [1, [["F", 2, 0], ["L", 1, -1]], [], []], [3, [["F", 0, -1], ["L", -1, -1]], [["-", 0, 0], ["-", -1, 0], ["-", 1, 0]], [["*", 0, -1]]]],
      "boundary": [-3, 4, -2, 1],
      "wall": [3, null]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[3, [["F", 2, 0], ["L", 2, 1]], [], [["*", 2, 0]]], [4, [["F", 0, 1], ["L", -2, 1]], [["-", 1, 0], ["-", 0, 0], ["-", -1, 0], ["-", -2, 0]], [["*", 1, 1], ["*", 0, 1], ["F", 2, 1]]]],
      "boundary": [-3, 4, -1, 2],
      "wall": [3, null]
    },
    {
      "initial_positions": [["F", -2, 0], ["L", 0, 0]],
      "targets": [[3, [["L", 2, -1], ["F", 1, 0]], [], [["-", 2, 0]]], [1, [["F", 2, 0], ["L", 1, -1]], [], []], [3, [["F", 0, -1], ["L", -1, -1]], [["-", 0, 0], ["-", 1, 0], ["-", -1, 0]], [["*", 0, -1]]]],
      "boundary": [-3, 4, -2, 1],
      "wall": [3, -3]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[3, [["F", 2, 0], ["L", 2, 1]], [], [["*", 2, 0]]], [4, [["F", 0, 1], ["L", -2, 1]], [["-", 1, 0], ["-", 0, 0], ["-", -1, 0], ["-", -2, 0]], [["*", 0, 1], ["*", 1, 1], ["F", 2, 1]]]],
      "boundary": [-3, 4, -1, 2],
      "wall": [3, 3]
    },
    {
      "initial_positions": [["F", -2, 0], ["L", 0, 0]],
      "targets": [[3, [["L", 2, -1], ["F", 1, 0]], [], [["-", 2, 0]]], [1, [["F", 2, 0], ["L", 1, -1]], [], []], [3, [["F", 0, -1], ["L", -1, -1]], [["-", 0, 0], ["-", 1, 0], ["-", -1, 0]], [["*", 0, -1]]]],
      "boundary": [-3, 4, -2, 1],
      "wall": [3, -2]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[3, [["F", 2, 0], ["L", 2, 1]], [], [["*", 2, 0]]], [4, [["F", 0, 1], ["L", -2, 1]], [["-", 1, 0], ["-", 0, 0], ["-", -1, 0], ["-", -2, 0]], [["*", 1, 1], ["*", 0, 1], ["F", 2, 1]]]],
      "boundary": [-3, 4, -1, 2],
      "wall": [3, 2]
    },
    {
      "initial_positions": [["F", -2, 0], ["L", 0, 0]],
      "targets": [[3, [["F", 1, 0], ["L", 2, -1]], [], [["-", 2, 0]]], [1, [["L", 1, -1], ["F", 2, 0]], [], []], [3, [["L", -1, -1], ["F", 0, -1]], [["-", -1, 0], ["-", 0, 0], ["-", 1, 0]], [["*", 0, -1]]]],
      "boundary": [-3, 4, -2, 1],
      "wall": [3, 2]
    }
  ]
};

const exec_2r_2c_v2_1 = {
  "environment": "rectangle",
  "number_of_robots": 2,
  "number_of_colors": 2,
  "visibility_range": 2,
  "all_color_letters": [
    ["F", 255],
    ["L", 16711680]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": true,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size": [-7, 7, -7, 7], "obstacles": null, "initial_configurations": []}],
  "goals": [
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["F", 0, 0], ["L", 1, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["L", 0, 0], ["F", -2, 0]],
      "targets": [[1, [["L", 1, 0], ["F", -1, 0]], [], []]],
      "boundary": [-3, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["L", 0, 0], ["F", -2, 0]],
      "targets": [[1, [["L", 1, 0], ["F", -1, 0]], [], []]],
      "boundary": [-3, 2, -1, 1],
      "wall": [null, -2]
    },
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["F", 0, 0], ["L", 1, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, 2]
    },
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -3, 1],
      "wall": [null, -2]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 1, 0]],
      "targets": [[1, [["L", 2, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 3, -2, 1],
      "wall": [null, -1]
    },
    {
      "initial_positions": [["L", 1, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 2, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 3, -1, 6],
      "wall": [null, 2]
    },
    {
      "initial_positions": [["L", 1, 0], ["F", 0, 0]],
      "targets": [[1, [["L", 2, 0], ["F", 1, 0]], [], []]],
      "boundary": [-1, 3, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["L", 0, 1], ["F", 2, 1]],
      "targets": [[2, [["L", 1, 0], ["F", -1, 0]], [], [["F", 1, 1], ["F", -1, 1]]], [2, [["F", 1, 0], ["L", 3, 0]], [], []]],
      "boundary": [-3, 4, -1, 3],
      "wall": [-2, 2]
    },
    {
      "initial_positions": [["L", 0, 0], ["F", 1, 0]],
      "targets": [[2, [["L", 0, 1], ["F", -1, 1]], [], [["F", -1, 0], ["F", 0, 0]]], [2, [["L", 2, 1], ["F", 1, 1]], [], []]],
      "boundary": [-3, 3, -2, 2],
      "wall": [-2, -1]
    },
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[2, [["F", 1, 0], ["L", 1, 1]], [], [["*", 1, 0]]], [4, [["F", -1, 1], ["L", -3, 1]], [["-", -3, 0], ["-", -2, 0], ["-", -1, 0], ["-", 0, 0]], [["*", -1, 1], ["*", 0, 1], ["*", 1, 1]]]],
      "boundary": [-4, 3, -1, 2],
      "wall": [2, -2]
    },
    {
      "initial_positions": [["L", 1, 0], ["F", -1, 0]],
      "targets": [[3, [["F", 2, 0], ["L", 1, -1]], [], [["F", 1, 0], ["L", 2, -1]]], [3, [["F", 0, -1], ["L", -1, -1]], [["-", 0, 0], ["-", -1, 0], ["-", 1, 0]], [["*", 0, -1]]]],
      "boundary": [-2, 4, -2, 1],
      "wall": [3, null]
    },
    {
      "initial_positions": [["L", 1, 0], ["F", 0, 0]],
      "targets": [[2, [["F", 2, 0], ["L", 2, 1]], [], [["*", 2, 0]]], [4, [["F", 0, 1], ["L", -2, 1]], [["-", 1, 0], ["-", 0, 0], ["-", -1, 0], ["-", -2, 0]], [["*", 1, 1], ["*", 0, 1], ["F", 2, 1]]]],
      "boundary": [-3, 4, -1, 2],
      "wall": [3, null]
    },
    {
      "initial_positions": [["L", 1, 0], ["F", -1, 0]],
      "targets": [[3, [["F", 2, 0], ["L", 1, -1]], [], [["F", 1, 0], ["L", 2, -1]]], [3, [["F", 0, -1], ["L", -1, -1]], [["-", 0, 0], ["-", 1, 0], ["-", -1, 0]], [["*", 0, -1]]]],
      "boundary": [-2, 4, -2, 1],
      "wall": [3, -3]
    },
    {
      "initial_positions": [["L", 1, 0], ["F", 0, 0]],
      "targets": [[2, [["F", 2, 0], ["L", 2, 1]], [], [["*", 2, 0]]], [4, [["F", 0, 1], ["L", -2, 1]], [["-", 1, 0], ["-", 0, 0], ["-", -1, 0], ["-", -2, 0]], [["*", 0, 1], ["*", 1, 1], ["F", 2, 1]]]],
      "boundary": [-3, 4, -1, 2],
      "wall": [3, 3]
    },
    {
      "initial_positions": [["L", 1, 0], ["F", -1, 0]],
      "targets": [[3, [["F", 2, 0], ["L", 1, -1]], [], [["L", 2, -1], ["F", 1, 0]]], [3, [["F", 0, -1], ["L", -1, -1]], [["-", 0, 0], ["-", 1, 0], ["-", -1, 0]], [["*", 0, -1]]]],
      "boundary": [-2, 4, -2, 1],
      "wall": [3, -2]
    },
    {
      "initial_positions": [["L", 1, 0], ["F", 0, 0]],
      "targets": [[2, [["F", 2, 0], ["L", 2, 1]], [], [["*", 2, 0]]], [4, [["F", 0, 1], ["L", -2, 1]], [["-", 1, 0], ["-", 0, 0], ["-", -1, 0], ["-", -2, 0]], [["*", 1, 1], ["*", 0, 1], ["F", 2, 1]]]],
      "boundary": [-3, 4, -1, 2],
      "wall": [3, 2]
    },
    {
      "initial_positions": [["L", 1, 0], ["F", -1, 0]],
      "targets": [[3, [["L", 1, -1], ["F", 2, 0]], [], [["F", 1, 0], ["L", 2, -1]]], [3, [["L", -1, -1], ["F", 0, -1]], [["-", -1, 0], ["-", 0, 0], ["-", 1, 0]], [["*", 0, -1]]]],
      "boundary": [-2, 4, -2, 1],
      "wall": [3, 2]
    }
  ]
};

const exec_3r_1c_v2_1 = {
  "environment": "rectangle",
  "number_of_robots": 3,
  "number_of_colors": 1,
  "visibility_range": 2,
  "all_color_letters": [
    ["L", 16711680]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": true,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size": [-7, 7, -7, 7], "obstacles": null, "initial_configurations": []}],
  "goals": [
    {
      "initial_positions": [["L", 0, 1], ["L", -1, 0], ["L", 0, -1]],
      "targets": [[1, [["L", 0, 0], ["L", 1, 1], ["L", 1, -1]], [], []]],
      "boundary": [-2, 2, -2, 2],
      "wall": [null, null]
    },
    {
      "initial_positions": [["L", -1, 0], ["L", 0, 1], ["L", 0, -1]],
      "targets": [[1, [["L", 0, 0], ["L", 1, 1], ["L", 1, -1]], [], []]],
      "boundary": [-2, 2, -2, 4],
      "wall": [null, 3]
    },
    {
      "initial_positions": [["L", 0, 1], ["L", -1, 0], ["L", 0, -1]],
      "targets": [[1, [["L", 0, 0], ["L", 1, 1], ["L", 1, -1]], [], []]],
      "boundary": [-2, 2, -2, 2],
      "wall": [null, -3]
    },
    {
      "initial_positions": [["L", 0, 1], ["L", -1, 0], ["L", 0, -1]],
      "targets": [[1, [["L", 0, 0], ["L", 1, 1], ["L", 1, -1]], [], []]],
      "boundary": [-2, 2, -2, 2],
      "wall": [null, 2]
    },
    {
      "initial_positions": [["L", 0, 1], ["L", -1, 0], ["L", 0, -1]],
      "targets": [[1, [["L", 0, 0], ["L", 1, 1], ["L", 1, -1]], [], []]],
      "boundary": [-2, 2, -2, 2],
      "wall": [null, -2]
    },
    {
      "initial_positions": [["L", 0, 1], ["L", -1, 1], ["L", -1, 0]],
      "targets": [[1, [["L", 0, 0], ["L", 0, 1], ["L", 1, 1]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, null]
    },
    {
      "initial_positions": [["L", 0, -1], ["L", 0, 0], ["L", 1, 0]],
      "targets": [[1, [["L", 2, 0], ["L", 1, 0], ["L", 1, -1]], [], []]],
      "boundary": [-1, 3, -2, 1],
      "wall": [null, 2]
    },
    {
      "initial_positions": [["L", 0, 1], ["L", -1, 1], ["L", -1, 0]],
      "targets": [[1, [["L", 0, 0], ["L", 0, 1], ["L", 1, 1]], [], []]],
      "boundary": [-2, 2, -3, 2],
      "wall": [null, -2]
    },
    {
      "initial_positions": [["L", -2, 1], ["L", -3, 0], ["L", -2, -1]],
      "targets": [[5, [["L", -2, 0], ["L", -2, -1], ["L", -3, -1]], [], [["-", 0, 1], ["-", 0, 0], ["-", 0, -1]]]],
      "boundary": [-4, 2, -2, 2],
      "wall": [1, null]
    },
    {
      "initial_positions": [["L", -2, 1], ["L", -3, 0], ["L", -2, -1]],
      "targets": [[5, [["L", -2, 0], ["L", -2, -1], ["L", -3, -1]], [], [["-", 0, 1], ["-", 0, 0], ["-", 0, -1]]]],
      "boundary": [-4, 2, -2, 2],
      "wall": [1, -3]
    },
    {
      "initial_positions": [["L", -2, 1], ["L", -3, 0], ["L", -2, -1]],
      "targets": [[5, [["L", -2, 0], ["L", -2, -1], ["L", -3, -1]], [], [["-", 0, 1], ["-", 0, 0], ["-", 0, -1]]]],
      "boundary": [-4, 2, -2, 2],
      "wall": [1, 3]
    },
    {
      "initial_positions": [["L", -3, 0], ["L", -2, 1], ["L", -2, -1]],
      "targets": [[5, [["L", -2, 0], ["L", -2, -1], ["L", -3, -1]], [], [["-", 0, 1], ["-", 0, 0], ["-", 0, -1]]]],
      "boundary": [-4, 2, -2, 2],
      "wall": [1, 2]
    },
    {
      "initial_positions": [["L", -3, 0], ["L", -2, 1], ["L", -2, -1]],
      "targets": [[5, [["L", -3, -1], ["L", -3, 1], ["L", -2, 0]], [], [["-", 0, 1], ["-", 0, -1], ["-", 0, 0]]]],
      "boundary": [-4, 2, -2, 2],
      "wall": [1, -2]
    },
    {
      "initial_positions": [["L", 2, 0], ["L", 2, 1], ["L", 1, 0]],
      "targets": [[6, [["L", 2, 1], ["L", 2, -1], ["L", 1, 0]], [["-", -1, 1]], [["-", -1, 0], ["-", -1, -1]]]],
      "boundary": [-3, 3, -2, 2],
      "wall": [-2, null]
    },
    {
      "initial_positions": [["L", 2, 0], ["L", 2, 1], ["L", 1, 0]],
      "targets": [[6, [["L", 2, 1], ["L", 2, -1], ["L", 1, 0]], [["-", -1, 1]], [["-", -1, 0], ["-", -1, -1]]]],
      "boundary": [-3, 3, -2, 2],
      "wall": [-2, -3]
    },
    {
      "initial_positions": [["L", 2, 0], ["L", 1, 0], ["L", 2, 1]],
      "targets": [[6, [["L", 2, 1], ["L", 2, -1], ["L", 1, 0]], [["-", -1, 1]], [["-", -1, 0], ["-", -1, -1]]]],
      "boundary": [-3, 3, -2, 2],
      "wall": [-2, -2]
    },
    {
      "initial_positions": [["L", -2, 0], ["L", -2, -1], ["L", -1, 0]],
      "targets": [[6, [["L", -1, 0], ["L", -2, 1], ["L", -2, -1]], [["-", 1, -1]], [["-", 1, 0], ["-", 1, 1]]]],
      "boundary": [-3, 3, -3, 2],
      "wall": [2, -3]
    }
  ]
};


const exec_3r_1c_v2_3 = {
  "environment": "rectangle",
  "number_of_robots": 3,
  "number_of_colors": 1,
  "visibility_range": 2,
  "all_color_letters": [
    ["L", 16711680]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": false,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size": [-7, 7, -7, 7], "obstacles": null, "initial_configurations": []}],
  "goals": [
    {
      "initial_positions": [["L", 0, 1], ["L", -1, 0], ["L", 0, -1]],
      "targets": [[1, [["L", 0, 0], ["L", 1, 1], ["L", 1, -1]], [], []]],
      "boundary": [-2, 2, -2, 2],
      "wall": [null, null]
    },
    {
      "initial_positions": [["L", -1, 0], ["L", 0, 1], ["L", 0, -1]],
      "targets": [[1, [["L", 0, 0], ["L", 1, 1], ["L", 1, -1]], [], []]],
      "boundary": [-2, 2, -2, 4],
      "wall": [null, 3]
    },
    {
      "initial_positions": [["L", 0, 1], ["L", -1, 0], ["L", 0, -1]],
      "targets": [[1, [["L", 0, 0], ["L", 1, 1], ["L", 1, -1]], [], []]],
      "boundary": [-2, 2, -2, 2],
      "wall": [null, -3]
    },
    {
      "initial_positions": [["L", 0, 1], ["L", -1, 0], ["L", 0, -1]],
      "targets": [[1, [["L", 0, 0], ["L", 1, 1], ["L", 1, -1]], [], []]],
      "boundary": [-2, 2, -2, 2],
      "wall": [null, 2]
    },
    {
      "initial_positions": [["L", 0, 1], ["L", -1, 0], ["L", 0, -1]],
      "targets": [[1, [["L", 0, 0], ["L", 1, 1], ["L", 1, -1]], [], []]],
      "boundary": [-2, 2, -2, 2],
      "wall": [null, -2]
    },
    {
      "initial_positions": [["L", 0, 1], ["L", -1, 1], ["L", -1, 0]],
      "targets": [[1, [["L", 0, 0], ["L", 0, 1], ["L", 1, 1]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, null]
    },
    {
      "initial_positions": [["L", 0, -1], ["L", 0, 0], ["L", 1, 0]],
      "targets": [[1, [["L", 2, 0], ["L", 1, 0], ["L", 1, -1]], [], []]],
      "boundary": [-1, 3, -2, 1],
      "wall": [null, 2]
    },
    {
      "initial_positions": [["L", 0, 1], ["L", -1, 1], ["L", -1, 0]],
      "targets": [[1, [["L", 0, 0], ["L", 0, 1], ["L", 1, 1]], [], []]],
      "boundary": [-2, 2, -3, 2],
      "wall": [null, -2]
    },
    {
      "initial_positions": [["L", -2, 1], ["L", -3, 0], ["L", -2, -1]],
      "targets": [[5, [["L", -2, 0], ["L", -2, -1], ["L", -3, -1]], [], [["-", 0, 1], ["-", 0, 0], ["-", 0, -1]]]],
      "boundary": [-4, 2, -2, 2],
      "wall": [1, null]
    },
    {
      "initial_positions": [["L", -2, 1], ["L", -3, 0], ["L", -2, -1]],
      "targets": [[5, [["L", -2, 0], ["L", -2, -1], ["L", -3, -1]], [], [["-", 0, 1], ["-", 0, 0], ["-", 0, -1]]]],
      "boundary": [-4, 2, -2, 2],
      "wall": [1, -3]
    },
    {
      "initial_positions": [["L", -2, 1], ["L", -3, 0], ["L", -2, -1]],
      "targets": [[5, [["L", -2, 0], ["L", -2, -1], ["L", -3, -1]], [], [["-", 0, 1], ["-", 0, 0], ["-", 0, -1]]]],
      "boundary": [-4, 2, -2, 2],
      "wall": [1, 3]
    },
    {
      "initial_positions": [["L", -3, 0], ["L", -2, 1], ["L", -2, -1]],
      "targets": [[5, [["L", -2, 0], ["L", -2, -1], ["L", -3, -1]], [], [["-", 0, 1], ["-", 0, 0], ["-", 0, -1]]]],
      "boundary": [-4, 2, -2, 2],
      "wall": [1, 2]
    },
    {
      "initial_positions": [["L", -3, 0], ["L", -2, 1], ["L", -2, -1]],
      "targets": [[5, [["L", -3, -1], ["L", -3, 1], ["L", -2, 0]], [], [["-", 0, 1], ["-", 0, -1], ["-", 0, 0]]]],
      "boundary": [-4, 2, -2, 2],
      "wall": [1, -2]
    },
    {
      "initial_positions": [["L", 2, 0], ["L", 2, 1], ["L", 1, 0]],
      "targets": [[6, [["L", 2, 1], ["L", 2, -1], ["L", 1, 0]], [["-", -1, 1]], [["-", -1, 0], ["-", -1, -1]]]],
      "boundary": [-3, 3, -2, 2],
      "wall": [-2, null]
    },
    {
      "initial_positions": [["L", 2, 0], ["L", 2, 1], ["L", 1, 0]],
      "targets": [[6, [["L", 2, 1], ["L", 2, -1], ["L", 1, 0]], [["-", -1, 1]], [["-", -1, 0], ["-", -1, -1]]]],
      "boundary": [-3, 3, -2, 2],
      "wall": [-2, -3]
    },
    {
      "initial_positions": [["L", 2, 0], ["L", 1, 0], ["L", 2, 1]],
      "targets": [[6, [["L", 2, 1], ["L", 2, -1], ["L", 1, 0]], [["-", -1, 1]], [["-", -1, 0], ["-", -1, -1]]]],
      "boundary": [-3, 3, -2, 2],
      "wall": [-2, -2]
    },
    {
      "initial_positions": [["L", -2, 0], ["L", -2, -1], ["L", -1, 0]],
      "targets": [[6, [["L", -1, 0], ["L", -2, 1], ["L", -2, -1]], [["-", 1, -1]], [["-", 1, 0], ["-", 1, 1]]]],
      "boundary": [-3, 3, -3, 2],
      "wall": [2, -3]
    }
  ]
};

const exec_2r_3c_v1_3 = {
  "environment": "rectangle",
  "number_of_robots": 2,
  "number_of_colors": 3,
  "visibility_range": 1,
  "all_color_letters": [
    ["F", 255],
    ["L", 16711680],
    ["R", 32768]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": true,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size":[-4,4,-4,4],"obstacles":null}],
  "goals": [
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[4, [["F", 0, 0], ["R", -1, 0]], [], [["L", 1, 0]]]],
      "boundary": [-2, 3, -1, 2],
      "wall": [2, null]
    },
    {
      "initial_positions": [["R", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -2, 0], ["R", -1, 0]],
      "targets": [[4, [["F", -1, 1], ["L", -2, 1]], [], [["R", 0, 0], ["F", -1, 0]]]],
      "boundary": [-3, 2, -1, 2],
      "wall": [1, null]
    },
    {
      "initial_positions": [["F", 1, 0], ["R", 0, 0]],
      "targets": [[4, [["L", 1, -1], ["F", 0, -1]], [], [["-", -1, -1], ["R", -1, 0], ["F", 0, 0]]]],
      "boundary": [-3, 2, -3, 1],
      "wall": [-2, -2]
    },
    {
      "initial_positions": [["L", 0, -1], ["F", -1, -1]],
      "targets": [[1, [["L", 1, -1], ["F", 0, -1]], [], []]],
      "boundary": [-2, 2, -3, 0],
      "wall": [null, -2]
    },
    {
      "initial_positions": [["F", -2, -1], ["L", -1, -1]],
      "targets": [[4, [["R", -2, -1], ["F", -1, -1]], [], [["L", 0, -1]]]],
      "boundary": [-3, 2, -3, 1],
      "wall": [1, -2]
    },
    {
      "initial_positions": [["F", -1, 0], ["R", 0, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["F", 2, 0], ["R", 1, 0]],
      "targets": [[3, [["R", 0, 2], ["L", 0, 1]], [], [["R", 0, 0], ["F", 1, 0]]]],
      "boundary": [-2, 3, -2, 3],
      "wall": [-1, -1]
    },
    {
      "initial_positions": [["R", 0, 1], ["L", -1, 1]],
      "targets": [[1, [["R", 1, 1], ["L", 0, 1]], [], []]],
      "boundary": [-2, 2, 0, 3],
      "wall": [null, 2]
    },
    {
      "initial_positions": [["L", -1, -1], ["R", -1, 0]],
      "targets": [[3, [["L", 1, 1], ["F", 0, 1]], [], [["R", -1, 1], ["L", -1, 0]]]],
      "boundary": [-3, 2, -2, 3],
      "wall": [-2, 2]
    },
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[4, [["R", -1, 0], ["F", 0, 0]], [], [["L", 1, 0]]]],
      "boundary": [-2, 3, -2, 2],
      "wall": [2, 1]
    },
    {
      "initial_positions": [["R", 0, 1], ["F", 1, 1]],
      "targets": [[2, [["F", 0, 0], ["L", 0, -1]], [], []]],
      "boundary": [-1, 2, -2, 3],
      "wall": [null, 2]
    }
  ]
};

const exec_2r_3c_v1_8 = {
  "environment": "rectangle",
  "number_of_robots": 2,
  "number_of_colors": 3,
  "visibility_range": 1,
  "all_color_letters": [
    ["F", 255],
    ["L", 16711680],
    ["R", 32768]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": true,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size":[-4,4,-4,4],"obstacles":null}],
  "goals": [
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[4, [["F", 0, 0], ["R", -1, 0]], [], []]],
      "boundary": [-2, 3, -2, 2],
      "wall": [2, null]
    },
    {
      "initial_positions": [["R", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -2, 0], ["R", -1, 0]],
      "targets": [[4, [["F", -1, 1], ["L", -2, 1]], [], []]],
      "boundary": [-3, 2, -1, 2],
      "wall": [1, null]
    },
    {
      "initial_positions": [["F", -1, 0], ["R", 0, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["F", 2, 0], ["R", 1, 0]],
      "targets": [[3, [["R", 0, 2], ["L", 0, 1]], [], []]],
      "boundary": [-2, 3, -2, 3],
      "wall": [-1, -1]
    },
    {
      "initial_positions": [["R", 0, 1], ["L", -1, 1]],
      "targets": [[1, [["R", 1, 1], ["L", 0, 1]], [], []]],
      "boundary": [-2, 2, 0, 3],
      "wall": [null, 2]
    },
    {
      "initial_positions": [["L", -1, -1], ["R", -1, 0]],
      "targets": [[3, [["L", 1, 1], ["F", 0, 1]], [], [["R", -1, 1], ["L", -1, 0]]]],
      "boundary": [-3, 2, -2, 3],
      "wall": [-2, 2]
    },
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["F", -2, 0], ["L", -1, 0]],
      "targets": [[4, [["R", -2, -1], ["F", -1, -1]], [], [["L", 0, 0], ["F", -1, 0]]]],
      "boundary": [-3, 2, -3, 1],
      "wall": [1, -2]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[4, [["R", -1, 0], ["F", 0, 0]], [], [["L", 1, 0]]]],
      "boundary": [-2, 3, -2, 2],
      "wall": [2, 1]
    },
    {
      "initial_positions": [["R", 0, 1], ["F", 1, 1]],
      "targets": [[2, [["F", 0, 0], ["L", 0, -1]], [], []]],
      "boundary": [-1, 2, -2, 3],
      "wall": [null, 2]
    }
  ]
};


const exec_2r_3c_v1_4 = {
  "environment": "rectangle",
  "number_of_robots": 2,
  "number_of_colors": 3,
  "visibility_range": 1,
  "all_color_letters": [
    ["F", 255],
    ["L", 16711680],
    ["R", 32768]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": true,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size":[-4,4,-4,4],"obstacles":null}],
  "goals": [
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[4, [["F", 0, 0], ["R", -1, 0]], [], []]],
      "boundary": [-2, 3, -1, 2],
      "wall": [2, null]
    },
    {
      "initial_positions": [["R", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -2, 0], ["R", -1, 0]],
      "targets": [[4, [["F", -1, 1], ["L", -2, 1]], [], []]],
      "boundary": [-3, 2, -1, 2],
      "wall": [1, null]
    },
    {
      "initial_positions": [["F", 1, 0], ["R", 0, 0]],
      "targets": [[4, [["L", 1, -1], ["F", 0, -1]], [], []]],
      "boundary": [-3, 2, -3, 1],
      "wall": [-2, -2]
    },
    {
      "initial_positions": [["L", 0, -1], ["F", -1, -1]],
      "targets": [[1, [["L", 1, -1], ["F", 0, -1]], [], []]],
      "boundary": [-2, 2, -3, 0],
      "wall": [null, -2]
    },
    {
      "initial_positions": [["F", -2, -1], ["L", -1, -1]],
      "targets": [[4, [["R", -2, -1], ["F", -1, -1]], [], []]],
      "boundary": [-3, 2, -3, 1],
      "wall": [1, -2]
    },
    {
      "initial_positions": [["F", -1, 0], ["R", 0, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["F", 2, 0], ["R", 1, 0]],
      "targets": [[3, [["R", 0, 2], ["L", 0, 1]], [], []]],
      "boundary": [-2, 3, -2, 3],
      "wall": [-1, -1]
    },
    {
      "initial_positions": [["R", 0, 1], ["L", -1, 1]],
      "targets": [[1, [["R", 1, 1], ["L", 0, 1]], [], []]],
      "boundary": [-2, 2, 0, 3],
      "wall": [null, 2]
    },
    {
      "initial_positions": [["L", -1, -1], ["R", -1, 0]],
      "targets": [[4, [["L", 1, 1], ["F", 0, 1]], [], []]],
      "boundary": [-3, 2, -2, 3],
      "wall": [-2, 2]
    },
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[4, [["R", -1, 0], ["R", 0, 0]], [], []]],
      "boundary": [-2, 3, -2, 2],
      "wall": [2, 1]
    },
    {
      "initial_positions": [["R", 0, 0], ["R", 1, 0]],
      "targets": [[1, [["R", -1, 0], ["R", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["R", 2, 0], ["R", 1, 0]],
      "targets": [[4, [["L", 0, -1], ["L", 0, -2]], [], []]],
      "boundary": [-2, 3, -3, 2],
      "wall": [-1, 1]
    },
    {
      "initial_positions": [["L", 0, 2], ["L", 0, 1]],
      "targets": [[1, [["R", 1, 1], ["F", 1, 2]], [], []]],
      "boundary": [-2, 2, -1, 3],
      "wall": [-1, null]
    }
  ]
};

const exec_2r_3c_v1_14 = {
  "environment": "rectangle",
  "number_of_robots": 2,
  "number_of_colors": 3,
  "visibility_range": 1,
  "all_color_letters": [
    ["F", 255],
    ["L", 16711680],
    ["R", 32768]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": true,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size":[-4,4,-4,4],"obstacles":null}],
  "goals": [
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["R", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -2, 0], ["R", -1, 0]],
      "targets": [[4, [["F", -1, 1], ["L", -2, 1]], [], []]],
      "boundary": [-3, 2, -1, 2],
      "wall": [1, null]
    },
    {
      "initial_positions": [["F", 1, 0], ["R", 0, 0]],
      "targets": [[4, [["L", 1, -1], ["F", 0, -1]], [], [["R", -1, 0], ["F", 0, 0]]]],
      "boundary": [-3, 2, -3, 1],
      "wall": [-2, -2]
    },
    {
      "initial_positions": [["L", 0, -1], ["F", -1, -1]],
      "targets": [[1, [["L", 1, -1], ["F", 0, -1]], [], []]],
      "boundary": [-2, 2, -3, 0],
      "wall": [null, -2]
    },
    {
      "initial_positions": [["F", -2, -1], ["L", -1, -1]],
      "targets": [[4, [["R", -2, -1], ["F", -1, -1]], [], [["L", 0, -1]]]],
      "boundary": [-3, 2, -3, 1],
      "wall": [1, -2]
    },
    {
      "initial_positions": [["F", -1, 0], ["R", 0, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["F", 2, 0], ["R", 1, 0]],
      "targets": [[3, [["R", 0, 2], ["L", 0, 1]], [], [["R", 0, 0], ["F", 1, 0]]]],
      "boundary": [-2, 3, -2, 3],
      "wall": [-1, -1]
    },
    {
      "initial_positions": [["R", 0, 1], ["L", -1, 1]],
      "targets": [[1, [["R", 1, 1], ["L", 0, 1]], [], []]],
      "boundary": [-2, 2, 0, 3],
      "wall": [null, 2]
    },
    {
      "initial_positions": [["L", -1, -1], ["R", -1, 0]],
      "targets": [[3, [["L", 1, 1], ["F", 0, 1]], [], [["R", -1, 1], ["L", -1, 0]]]],
      "boundary": [-3, 2, -2, 3],
      "wall": [-2, 2]
    },
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["F", -2, 0], ["L", -1, 0]],
      "targets": [[4, [["F", -1, 0], ["R", -2, 0]], [], [["L", 0, 0]]]],
      "boundary": [-3, 2, -3, 1],
      "wall": [1, -2]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[4, [["R", -1, 0], ["R", 0, 0]], [], [["F", 0, 0], ["L", 1, 0]]]],
      "boundary": [-2, 3, -2, 2],
      "wall": [2, 1]
    },
    {
      "initial_positions": [["R", 0, 0], ["R", 1, 0]],
      "targets": [[1, [["R", -1, 0], ["R", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["R", 2, 0], ["R", 1, 0]],
      "targets": [[4, [["F", 0, -1], ["F", 0, -2]], [], [["R", 0, 0], ["R", 1, 0]]]],
      "boundary": [-2, 3, -3, 2],
      "wall": [-1, 1]
    },
    {
      "initial_positions": [["F", 0, 1], ["F", 0, 2]],
      "targets": [[2, [["F", 1, 1], ["R", 2, 1]], [], []]],
      "boundary": [-2, 3, 0, 3],
      "wall": [-1, null]
    }
  ]
};

const exec_2r_3c_v1_2 = {
  "environment": "rectangle",
  "number_of_robots": 2,
  "number_of_colors": 3,
  "visibility_range": 1,
  "all_color_letters": [
    ["F", 255],
    ["L", 16711680],
    ["R", 32768]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": true,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size":[-4,4,-4,4],"obstacles":null}],
  "goals": [
    {
      "initial_positions": [["L", 0, 1], ["F", 0, 0]],
      "targets": [[1, [["F", 1, 0], ["L", 1, 1]], [], []]],
      "boundary": [-1, 2, -1, 2],
      "wall": [null, null]
    },
    {
      "initial_positions": [["R", 0, 0], ["F", 0, 1]],
      "targets": [[1, [["F", 1, 1], ["R", 1, 0]], [], []]],
      "boundary": [-1, 2, -1, 2],
      "wall": [null, null]
    },
    {
      "initial_positions": [["L", -1, 1], ["F", -1, 0]],
      "targets": [[3, [["R", -1, 2], ["F", -1, 1]], [], [["-", 0, 1], ["-", 0, 0]]]],
      "boundary": [-3, 2, -1, 3],
      "wall": [1, null]
    },
    {
      "initial_positions": [["R", 0, 0], ["F", 0, 1]],
      "targets": [[1, [["R", 1, 0], ["F", 1, 1]], [], []]],
      "boundary": [-1, 2, -2, 2],
      "wall": [null, -1]
    },
    {
      "initial_positions": [["L", -1, 1], ["F", -1, 0]],
      "targets": [[3, [["R", -1, 2], ["F", -1, 1]], [], [["-", 0, 2]]]],
      "boundary": [-2, 2, -1, 4],
      "wall": [1, 3]
    },
    {
      "initial_positions": [["R", 1, 1], ["F", 1, 0]],
      "targets": [[4, [["F", 1, 0], ["R", 1, -1]], [], [["-", 0, 1]]]],
      "boundary": [-2, 2, -2, 3],
      "wall": [-1, 2]
    },
    {
      "initial_positions": [["F", -1, 1], ["R", -1, 0]],
      "targets": [[3, [["L", -1, -1], ["F", -1, 0]], [], []]],
      "boundary": [-2, 2, -2, 2],
      "wall": [1, null]
    },
    {
      "initial_positions": [["F", -1, 2], ["R", -1, 1]],
      "targets": [[3, [["L", -1, 0], ["F", -1, 1]], [], [["-", 0, 0]]]],
      "boundary": [-2, 2, -2, 3],
      "wall": [1, -1]
    },
    {
      "initial_positions": [["L", 0, 1], ["F", 0, 0]],
      "targets": [[1, [["L", 1, 1], ["F", 1, 0]], [], []]],
      "boundary": [-1, 2, -1, 3],
      "wall": [null, 2]
    },
    {
      "initial_positions": [["L", 0, 1], ["F", 0, 0]],
      "targets": [[4, [["F", 0, 0], ["L", 0, -1]], [], [["-", 1, 1]]]],
      "boundary": [-1, 3, -2, 3],
      "wall": [2, 2]
    }
  ]
};

const exec_2r_2c_v2_3 = {
  "environment": "rectangle",
  "number_of_robots": 2,
  "number_of_colors": 2,
  "visibility_range": 2,
  "all_color_letters": [
    ["F", 255],
    ["L", 16711680]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": true,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size": [-7, 7, -7, 7], "obstacles": null, "initial_configurations": []}, {"size": [-6, 7, -6, 7], "obstacles": null, "initial_configurations": []}, {"size": [-6, 6, -6, 6], "obstacles": null, "initial_configurations": []}],
  "goals": [
    {
      "initial_positions": [["L", 0, 1], ["F", 0, 0]],
      "targets": [[1, [["F", 1, 0], ["L", 1, 1]], [], []]],
      "boundary": [-1, 2, -1, 2],
      "wall": [null, null]
    },
    {
      "initial_positions": [["L", -1, 1], ["F", -1, 0]],
      "targets": [[2, [["L", 1, 1], ["F", 1, 0]], [], []], [3, [["F", -1, 2], ["L", -1, 0]], [["-", 0, 2], ["-", 1, 2]], [["F", 0, 1]]]],
      "boundary": [-2, 3, -1, 3],
      "wall": [2, 4]
    },
    {
      "initial_positions": [["L", -1, 1], ["F", -1, 0]],
      "targets": [[2, [["L", 1, 1], ["F", 1, 0]], [], []], [3, [["F", -1, 2], ["L", -1, 0]], [["-", 0, 2], ["-", 1, 2]], [["F", 0, 1]]]],
      "boundary": [-2, 3, -1, 3],
      "wall": [2, null]
    },
    {
      "initial_positions": [["F", 0, 0], ["L", 0, 2]],
      "targets": [[1, [["L", 1, 2], ["F", 1, 0]], [], []]],
      "boundary": [-1, 2, -1, 3],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", 1, 2], ["L", 1, 0]],
      "targets": [[2, [["F", -1, 2], ["L", -1, 0]], [], []], [3, [["L", 1, 2], ["F", 1, 1]], [["-", 0, 0], ["-", 1, 0]], [["F", 0, 1]]]],
      "boundary": [-3, 2, -1, 3],
      "wall": [-2, null]
    },
    {
      "initial_positions": [["L", 0, 1], ["F", 0, -1]],
      "targets": [[1, [["L", 1, 1], ["F", 1, -1]], [], []]],
      "boundary": [-1, 2, -2, 4],
      "wall": [null, 3]
    },
    {
      "initial_positions": [["L", 0, 1], ["F", 0, 0]],
      "targets": [[1, [["L", 1, 1], ["F", 1, 0]], [], []]],
      "boundary": [-1, 2, -1, 4],
      "wall": [null, 3]
    },
    {
      "initial_positions": [["L", 0, 1], ["F", 0, -1]],
      "targets": [[1, [["L", 1, 1], ["F", 1, -1]], [], []]],
      "boundary": [-1, 2, -4, 2],
      "wall": [null, -3]
    },
    {
      "initial_positions": [["F", 2, 2], ["L", 2, 0]],
      "targets": [[2, [["L", 0, 0], ["F", 0, 2]], [], []], [3, [["L", 2, 2], ["F", 2, 1]], [["-", 2, 0], ["-", 1, 0]], [["F", 1, 1]]]],
      "boundary": [-2, 3, -1, 5],
      "wall": [-1, 4]
    },
    {
      "initial_positions": [["L", -1, 1], ["F", -1, 0]],
      "targets": [[2, [["L", 1, 1], ["F", 1, 0]], [], []], [4, [["F", -2, 2], ["L", -1, 1]], [["-", 1, 1]], [["-", 1, 2], ["F", -1, 2]]]],
      "boundary": [-3, 3, -1, 4],
      "wall": [2, 3]
    },
    {
      "initial_positions": [["F", 0, 0], ["L", -1, 1]],
      "targets": [[1, [["F", 1, 0], ["L", 0, 1]], [], []]],
      "boundary": [-2, 2, -2, 2],
      "wall": [null, -1]
    },
    {
      "initial_positions": [["L", 1, 0], ["F", 0, 1]],
      "targets": [[2, [["F", -2, 1], ["L", -1, 0]], [], []], [4, [["L", 0, 0], ["F", 0, -2]], [["-", -2, -2], ["-", -2, -1], ["-", -1, -2], ["-", -1, 1], ["-", 0, 1]], [["*", 0, 0], ["*", -1, 0], ["F", -1, -1], ["F", 0, -1]]]],
      "boundary": [-4, 2, -3, 3],
      "wall": [-3, 2]
    },
    {
      "initial_positions": [["L", -1, 1], ["F", -1, -1]],
      "targets": [[2, [["L", 1, 1], ["F", 1, -1]], [], []], [3, [["L", -1, -1], ["F", -1, 0]], [["-", -1, 1], ["-", 0, 1]], [["F", 0, 0]]]],
      "boundary": [-2, 3, -2, 4],
      "wall": [2, 3]
    }
  ]
};


const exec_2r_2c_v2_5 = {
  "environment": "rectangle",
  "number_of_robots": 2,
  "number_of_colors": 2,
  "visibility_range": 2,
  "all_color_letters": [
    ["F", 255],
    ["L", 16711680]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": false,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size": [-7, 7, -7, 7], "obstacles": null, "initial_configurations": []}, {"size": [-6, 7, -6, 7], "obstacles": null, "initial_configurations": []}, {"size": [-6, 6, -6, 6], "obstacles": null, "initial_configurations": []}],
  "goals": [
    {
      "initial_positions": [["L", 0, 1], ["F", 0, 0]],
      "targets": [[1, [["F", 1, 0], ["L", 1, 1]], [], []]],
      "boundary": [-1, 2, -1, 2],
      "wall": [null, null]
    },
    {
      "initial_positions": [["L", -1, 1], ["F", -1, 0]],
      "targets": [[2, [["L", 1, 1], ["F", 1, 0]], [], []], [3, [["F", -1, 2], ["L", -1, 0]], [["-", 0, 2], ["-", 1, 2]], [["F", 0, 1]]]],
      "boundary": [-2, 3, -1, 3],
      "wall": [2, 4]
    },
    {
      "initial_positions": [["L", -1, 1], ["F", -1, 0]],
      "targets": [[2, [["L", 1, 1], ["F", 1, 0]], [], []], [3, [["F", -1, 2], ["L", -1, 0]], [["-", 0, 2], ["-", 1, 2]], [["F", 0, 1]]]],
      "boundary": [-2, 3, -1, 3],
      "wall": [2, null]
    },
    {
      "initial_positions": [["F", 0, 0], ["L", 0, 2]],
      "targets": [[1, [["L", 1, 2], ["F", 1, 0]], [], []]],
      "boundary": [-1, 2, -1, 3],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", 1, 2], ["L", 1, 0]],
      "targets": [[2, [["F", -1, 2], ["L", -1, 0]], [], []], [3, [["L", 1, 2], ["F", 1, 1]], [["-", 0, 0], ["-", 1, 0]], [["F", 0, 1]]]],
      "boundary": [-3, 2, -1, 3],
      "wall": [-2, null]
    },
    {
      "initial_positions": [["L", 0, 1], ["F", 0, -1]],
      "targets": [[1, [["L", 1, 1], ["F", 1, -1]], [], []]],
      "boundary": [-1, 2, -2, 4],
      "wall": [null, 3]
    },
    {
      "initial_positions": [["L", 0, 1], ["F", 0, 0]],
      "targets": [[1, [["L", 1, 1], ["F", 1, 0]], [], []]],
      "boundary": [-1, 2, -1, 4],
      "wall": [null, 3]
    },
    {
      "initial_positions": [["L", 0, 1], ["F", 0, -1]],
      "targets": [[1, [["L", 1, 1], ["F", 1, -1]], [], []]],
      "boundary": [-1, 2, -4, 2],
      "wall": [null, -3]
    },
    {
      "initial_positions": [["F", 2, 2], ["L", 2, 0]],
      "targets": [[2, [["L", 0, 0], ["F", 0, 2]], [], []], [3, [["L", 2, 2], ["F", 2, 1]], [["-", 2, 0], ["-", 1, 0]], [["F", 1, 1]]]],
      "boundary": [-2, 3, -1, 5],
      "wall": [-1, 4]
    },
    {
      "initial_positions": [["L", -1, 1], ["F", -1, 0]],
      "targets": [[2, [["L", 1, 1], ["F", 1, 0]], [], []], [4, [["F", -2, 2], ["L", -1, 1]], [["-", 1, 1]], [["-", 1, 2], ["F", -1, 2]]]],
      "boundary": [-3, 3, -1, 4],
      "wall": [2, 3]
    },
    {
      "initial_positions": [["F", 0, 0], ["L", -1, 1]],
      "targets": [[1, [["F", 1, 0], ["L", 0, 1]], [], []]],
      "boundary": [-2, 2, -2, 2],
      "wall": [null, -1]
    },
    {
      "initial_positions": [["L", 1, 0], ["F", 0, 1]],
      "targets": [[2, [["F", -2, 1], ["L", -1, 0]], [], []], [4, [["L", 0, 0], ["F", 0, -2]], [["-", -2, -2], ["-", -2, -1], ["-", -1, -2], ["-", -1, 1], ["-", 0, 1]], [["*", 0, 0], ["*", -1, 0], ["F", -1, -1], ["F", 0, -1]]]],
      "boundary": [-4, 2, -3, 3],
      "wall": [-3, 2]
    },
    {
      "initial_positions": [["L", -1, 1], ["F", -1, -1]],
      "targets": [[2, [["L", 1, 1], ["F", 1, -1]], [], []], [3, [["L", -1, -1], ["F", -1, 0]], [["-", -1, 1], ["-", 0, 1]], [["F", 0, 0]]]],
      "boundary": [-2, 3, -2, 4],
      "wall": [2, 3]
    }
  ]
};
const exec_2r_3c_v1_9 = {
  "environment": "rectangle",
  "number_of_robots": 2,
  "number_of_colors": 3,
  "visibility_range": 1,
  "all_color_letters": [
    ["F", 255],
    ["L", 16711680],
    ["R", 32768]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": true,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size":[-4,4,-4,4],"obstacles":null}],
  "goals": [
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[4, [["F", 0, 0], ["R", -1, 0]], [], []]],
      "boundary": [-2, 3, -2, 2],
      "wall": [2, null]
    },
    {
      "initial_positions": [["R", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -2, 0], ["R", -1, 0]],
      "targets": [[4, [["F", -1, 1], ["L", -2, 1]], [], []]],
      "boundary": [-3, 2, -1, 2],
      "wall": [1, null]
    },
    {
      "initial_positions": [["F", -1, 0], ["R", 0, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["F", 2, 0], ["R", 1, 0]],
      "targets": [[3, [["R", 0, 2], ["L", 0, 1]], [], [["R", 0, 0], ["F", 1, 0]]]],
      "boundary": [-2, 3, -2, 3],
      "wall": [-1, -1]
    },
    {
      "initial_positions": [["R", 0, 1], ["L", -1, 1]],
      "targets": [[1, [["R", 1, 1], ["L", 0, 1]], [], []]],
      "boundary": [-2, 2, 0, 3],
      "wall": [null, 2]
    },
    {
      "initial_positions": [["L", -1, -1], ["R", -1, 0]],
      "targets": [[3, [["L", 1, 1], ["F", 0, 1]], [], [["R", -1, 1], ["L", -1, 0]]]],
      "boundary": [-3, 2, -2, 3],
      "wall": [-2, 2]
    },
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["F", -2, 0], ["L", -1, 0]],
      "targets": [[4, [["R", -2, -1], ["F", -1, -1]], [], [["L", 0, 0], ["F", -1, 0]]]],
      "boundary": [-3, 2, -3, 1],
      "wall": [1, -2]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[4, [["R", -1, 0], ["R", 0, 0]], [], [["F", 0, 0], ["L", 1, 0]]]],
      "boundary": [-2, 3, -2, 2],
      "wall": [2, 1]
    },
    {
      "initial_positions": [["R", 1, 0], ["R", 0, 0]],
      "targets": [[1, [["R", 0, 0], ["R", -1, 0]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["R", 2, 0], ["R", 1, 0]],
      "targets": [[4, [["L", 0, -1], ["L", 0, -2]], [], [["R", 0, 0], ["R", 1, 0]]]],
      "boundary": [-2, 3, -3, 2],
      "wall": [-1, 1]
    },
    {
      "initial_positions": [["L", 0, 2], ["L", 0, 1]],
      "targets": [[1, [["R", 1, 1], ["F", 1, 2]], [], []]],
      "boundary": [-2, 2, -1, 3],
      "wall": [-1, null]
    }
  ]
};
const exec10_unused={
  "environment": "rectangle",
  "number_of_robots": 2,
  "number_of_colors": 3,
  "visibility_range": 1,
  "all_color_letters": [
    ["F", 255],
    ["L", 16711680],
    ["R", 32768]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": true,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size": [-4, 4, -4, 4], "obstacles": null, "initial_configurations": []}],
  "goals": [
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", 0, 0], ["L", 1, 0]],
      "targets": [[3, [["F", 0, 0], ["R", -1, 0]], [], []]],
      "boundary": [-2, 3, -1, 2],
      "wall": [2, null]
    },
    {
      "initial_positions": [["R", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["R", 0, 0], ["F", -1, 0]],
      "targets": [[3, [["F", -1, 1], ["L", -2, 1]], [], []]],
      "boundary": [-3, 2, -1, 2],
      "wall": [1, null]
    },
    {
      "initial_positions": [["R", -1, 0], ["F", 0, 0]],
      "targets": [[3, [["L", 1, -1], ["F", 0, -1]], [], []]],
      "boundary": [-3, 2, -3, 1],
      "wall": [-2, -2]
    },
    {
      "initial_positions": [["L", 0, -1], ["F", -1, -1]],
      "targets": [[1, [["L", 1, -1], ["F", 0, -1]], [], []]],
      "boundary": [-2, 2, -3, 0],
      "wall": [null, -2]
    },
    {
      "initial_positions": [["L", 0, -1], ["F", -1, -1]],
      "targets": [[3, [["R", -2, -1], ["F", -1, -1]], [], []]],
      "boundary": [-3, 2, -3, 1],
      "wall": [1, -2]
    },
    {
      "initial_positions": [["F", -1, 0], ["R", 0, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["R", 0, 0], ["F", 1, 0]],
      "targets": [[3, [["F", 1, 2], ["R", 1, 1]], [], []]],
      "boundary": [-2, 2, -2, 3],
      "wall": [-1, -1]
    }
  ]
}

const exec_2r_3c_v1_6 = {
  "environment": "rectangle",
  "number_of_robots": 2,
  "number_of_colors": 3,
  "visibility_range": 1,
  "all_color_letters": [
    ["F", 255],
    ["L", 16711680],
    ["R", 32768]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": true,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size":[-4,4,-4,4],"obstacles":null}],
  "goals": [
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[4, [["F", 0, 0], ["R", -1, 0]], [], []]],
      "boundary": [-2, 3, -1, 2],
      "wall": [2, null]
    },
    {
      "initial_positions": [["R", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -2, 0], ["R", -1, 0]],
      "targets": [[4, [["F", -1, 1], ["L", -2, 1]], [], []]],
      "boundary": [-3, 2, -1, 2],
      "wall": [1, null]
    },
    {
      "initial_positions": [["F", 1, 0], ["R", 0, 0]],
      "targets": [[4, [["L", 1, -1], ["F", 0, -1]], [], []]],
      "boundary": [-3, 2, -3, 1],
      "wall": [-2, -2]
    },
    {
      "initial_positions": [["L", 0, -1], ["F", -1, -1]],
      "targets": [[1, [["L", 1, -1], ["F", 0, -1]], [], []]],
      "boundary": [-2, 2, -3, 0],
      "wall": [null, -2]
    },
    {
      "initial_positions": [["F", -2, -1], ["L", -1, -1]],
      "targets": [[4, [["R", -2, -1], ["F", -1, -1]], [], []]],
      "boundary": [-3, 2, -3, 1],
      "wall": [1, -2]
    },
    {
      "initial_positions": [["F", -1, 0], ["R", 0, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["F", 2, 0], ["R", 1, 0]],
      "targets": [[5, [["L", 2, 2], ["F", 2, 1]], [], [["R", 0, 0], ["F", 1, 0]]]],
      "boundary": [-2, 3, -2, 3],
      "wall": [-1, -1]
    }
  ]
};

const exec_2r_3c_v1_7 = {
  "environment": "rectangle",
  "number_of_robots": 2,
  "number_of_colors": 3,
  "visibility_range": 1,
  "all_color_letters": [
    ["F", 255],
    ["L", 16711680],
    ["R", 32768]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": true,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size":[-4,4,-4,4],"obstacles":null}],
  "goals": [
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[4, [["F", 0, 0], ["R", -1, 0]], [], []]],
      "boundary": [-2, 3, -1, 2],
      "wall": [2, null]
    },
    {
      "initial_positions": [["R", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -2, 0], ["R", -1, 0]],
      "targets": [[4, [["F", -1, 1], ["L", -2, 1]], [], []]],
      "boundary": [-3, 2, -1, 2],
      "wall": [1, null]
    },
    {
      "initial_positions": [["F", 1, 0], ["R", 0, 0]],
      "targets": [[4, [["L", 1, -1], ["F", 0, -1]], [], [["R", -1, 0], ["F", 0, 0]]]],
      "boundary": [-3, 2, -3, 1],
      "wall": [-2, -2]
    },
    {
      "initial_positions": [["L", 0, -1], ["F", -1, -1]],
      "targets": [[1, [["L", 1, -1], ["F", 0, -1]], [], []]],
      "boundary": [-2, 2, -3, 0],
      "wall": [null, -2]
    },
    {
      "initial_positions": [["F", -2, -1], ["L", -1, -1]],
      "targets": [[5, [["F", -1, 1], ["L", -2, 1]], [], [["L", 0, -1], ["F", -1, -1]]]],
      "boundary": [-3, 2, -3, 2],
      "wall": [1, -2]
    }
  ]
};
const exec_2r_3c_v1_5 = {
  "environment": "rectangle",
  "number_of_robots": 2,
  "number_of_colors": 3,
  "visibility_range": 1,
  "all_color_letters": [
    ["F", 255],
    ["L", 16711680],
    ["R", 32768]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": true,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size":[-4,4,-4,4],"obstacles":null}],
  "goals": [
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[4, [["F", 0, 0], ["R", -1, 0]], [], []]],
      "boundary": [-2, 3, -1, 2],
      "wall": [2, null]
    },
    {
      "initial_positions": [["R", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -2, 0], ["R", -1, 0]],
      "targets": [[4, [["F", -1, 1], ["L", -2, 1]], [], []]],
      "boundary": [-3, 2, -1, 2],
      "wall": [1, null]
    },
    {
      "initial_positions": [["F", 1, 0], ["R", 0, 0]],
      "targets": [[4, [["L", 1, -1], ["F", 0, -1]], [], []]],
      "boundary": [-3, 2, -3, 1],
      "wall": [-2, -2]
    },
    {
      "initial_positions": [["L", 0, -1], ["F", -1, -1]],
      "targets": [[1, [["L", 1, -1], ["F", 0, -1]], [], []]],
      "boundary": [-2, 2, -3, 0],
      "wall": [null, -2]
    },
    {
      "initial_positions": [["F", -2, -1], ["L", -1, -1]],
      "targets": [[4, [["R", -2, -1], ["F", -1, -1]], [], []]],
      "boundary": [-3, 2, -3, 1],
      "wall": [1, -2]
    },
    {
      "initial_positions": [["F", -1, 0], ["R", 0, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["F", 2, 0], ["R", 1, 0]],
      "targets": [[3, [["R", 0, 2], ["L", 0, 1]], [], []]],
      "boundary": [-2, 3, -2, 3],
      "wall": [-1, -1]
    },
    {
      "initial_positions": [["R", 0, 1], ["L", -1, 1]],
      "targets": [[1, [["R", 1, 1], ["L", 0, 1]], [], []]],
      "boundary": [-2, 2, 0, 3],
      "wall": [null, 2]
    },
    {
      "initial_positions": [["L", -1, -1], ["R", -1, 0]],
      "targets": [[4, [["F", 0, 0], ["R", 0, -1]], [], []]],
      "boundary": [-3, 2, -2, 3],
      "wall": [-2, 2]
    }
  ]
};
const exec_3r_1c_v2_2 = {
  "environment": "rectangle",
  "number_of_robots": 3,
  "number_of_colors": 1,
  "visibility_range": 2,
  "all_color_letters": [
    ["L", 16711680]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": true,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size": [-7, 7, -7, 7], "obstacles": null, "initial_configurations": []}],
  "goals": [
    {
      "initial_positions": [["L", 0, 0], ["L", -1, 0], ["L", -2, -1]],
      "targets": [[1, [["L", 0, 0], ["L", 1, 0], ["L", -1, -1]], [], []]],
      "boundary": [-3, 2, -2, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["L", -2, 0], ["L", -1, 1], ["L", 0, 1]],
      "targets": [[5, [["L", 0, 1], ["L", 0, 0], ["L", -1, 0]], [], [["-", 2, 0], ["-", 1, 0]]]],
      "boundary": [-3, 4, -1, 2],
      "wall": [3, null]
    },
    {
      "initial_positions": [["L", 1, 0], ["L", 1, -1], ["L", 0, -1]],
      "targets": [[1, [["L", 0, 0], ["L", 0, -1], ["L", -1, -1]], [], []]],
      "boundary": [-2, 2, -2, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["L", 3, 1], ["L", 3, 0], ["L", 2, 0]],
      "targets": [[6, [["L", 2, -1], ["L", 3, 0], ["L", 4, 0]], [], [["-", 0, 0]]]],
      "boundary": [-2, 5, -2, 2],
      "wall": [-1, null]
    },
    {
      "initial_positions": [["L", 1, 0], ["L", 0, 0], ["L", 1, 1]],
      "targets": [[6, [["L", 0, -1], ["L", 2, 0], ["L", 1, 0]], [], [["-", -2, 0]]]],
      "boundary": [-4, 3, -4, 2],
      "wall": [-3, -3]
    },
    {
      "initial_positions": [["L", 1, 0], ["L", 0, 0], ["L", -1, -1]],
      "targets": [[1, [["L", 2, 0], ["L", 1, 0], ["L", 0, -1]], [], []]],
      "boundary": [-2, 3, -4, 2],
      "wall": [null, -3]
    },
    {
      "initial_positions": [["L", -1, 1], ["L", -2, 0], ["L", 0, 1]],
      "targets": [[5, [["L", 0, 0], ["L", 0, 1], ["L", -1, 0]], [], [["-", 2, 0], ["-", 1, 0]]]],
      "boundary": [-3, 4, -3, 2],
      "wall": [3, -2]
    },
    {
      "initial_positions": [["L", 0, 0], ["L", 1, 0], ["L", 1, 1]],
      "targets": [[1, [["L", 0, 0], ["L", -1, 0], ["L", 0, 1]], [], []]],
      "boundary": [-2, 2, -3, 2],
      "wall": [null, -2]
    },
    {
      "initial_positions": [["L", 2, 1], ["L", 2, 0], ["L", 1, 0]],
      "targets": [[6, [["L", 1, 0], ["L", 2, 1], ["L", 2, -1]], [], [["-", -1, -1], ["-", -1, 0], ["-", 0, 0], ["-", 0, -1], ["-", 1, -1]]]],
      "boundary": [-3, 3, -3, 2],
      "wall": [-2, -2]
    },
    {
      "initial_positions": [["L", 0, -2], ["L", -1, -1], ["L", 0, 0]],
      "targets": [[1, [["L", 0, -1], ["L", 1, -2], ["L", 1, 0]], [], []]],
      "boundary": [-2, 2, -4, 1],
      "wall": [null, -3]
    },
    {
      "initial_positions": [["L", -1, 0], ["L", 0, -1], ["L", 0, 1]],
      "targets": [[6, [["L", -1, 1], ["L", -1, 2], ["L", 0, 1]], [], [["-", 2, -1]]]],
      "boundary": [-2, 4, -3, 3],
      "wall": [3, -2]
    }
  ]
};


const exec_3r_1c_v2_4 = {
  "environment": "rectangle",
  "number_of_robots": 3,
  "number_of_colors": 1,
  "visibility_range": 2,
  "all_color_letters": [
    ["L", 16711680]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": false,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size": [-7, 7, -7, 7], "obstacles": null, "initial_configurations": []}],
  "goals": [
    {
      "initial_positions": [["L", 0, 0], ["L", -1, 0], ["L", -2, -1]],
      "targets": [[1, [["L", 0, 0], ["L", 1, 0], ["L", -1, -1]], [], []]],
      "boundary": [-3, 2, -2, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["L", -2, 0], ["L", -1, 1], ["L", 0, 1]],
      "targets": [[5, [["L", 0, 1], ["L", 0, 0], ["L", -1, 0]], [], [["-", 2, 0], ["-", 1, 0]]]],
      "boundary": [-3, 4, -1, 2],
      "wall": [3, null]
    },
    {
      "initial_positions": [["L", 1, 0], ["L", 1, -1], ["L", 0, -1]],
      "targets": [[1, [["L", 0, 0], ["L", 0, -1], ["L", -1, -1]], [], []]],
      "boundary": [-2, 2, -2, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["L", 3, 1], ["L", 3, 0], ["L", 2, 0]],
      "targets": [[6, [["L", 2, -1], ["L", 3, 0], ["L", 4, 0]], [], [["-", 0, 0]]]],
      "boundary": [-2, 5, -2, 2],
      "wall": [-1, null]
    },
    {
      "initial_positions": [["L", 1, 0], ["L", 0, 0], ["L", 1, 1]],
      "targets": [[6, [["L", 0, -1], ["L", 2, 0], ["L", 1, 0]], [], [["-", -2, 0]]]],
      "boundary": [-4, 3, -4, 2],
      "wall": [-3, -3]
    },
    {
      "initial_positions": [["L", 1, 0], ["L", 0, 0], ["L", -1, -1]],
      "targets": [[1, [["L", 2, 0], ["L", 1, 0], ["L", 0, -1]], [], []]],
      "boundary": [-2, 3, -4, 2],
      "wall": [null, -3]
    },
    {
      "initial_positions": [["L", -1, 1], ["L", -2, 0], ["L", 0, 1]],
      "targets": [[5, [["L", 0, 0], ["L", 0, 1], ["L", -1, 0]], [], [["-", 2, 0], ["-", 1, 0]]]],
      "boundary": [-3, 4, -3, 2],
      "wall": [3, -2]
    },
    {
      "initial_positions": [["L", 0, 0], ["L", 1, 0], ["L", 1, 1]],
      "targets": [[1, [["L", 0, 0], ["L", -1, 0], ["L", 0, 1]], [], []]],
      "boundary": [-2, 2, -3, 2],
      "wall": [null, -2]
    },
    {
      "initial_positions": [["L", 2, 1], ["L", 2, 0], ["L", 1, 0]],
      "targets": [[6, [["L", 1, 0], ["L", 2, 1], ["L", 2, -1]], [], [["-", -1, -1], ["-", -1, 0], ["-", 0, 0], ["-", 0, -1], ["-", 1, -1]]]],
      "boundary": [-3, 3, -3, 2],
      "wall": [-2, -2]
    },
    {
      "initial_positions": [["L", 0, -2], ["L", -1, -1], ["L", 0, 0]],
      "targets": [[1, [["L", 0, -1], ["L", 1, -2], ["L", 1, 0]], [], []]],
      "boundary": [-2, 2, -4, 1],
      "wall": [null, -3]
    },
    {
      "initial_positions": [["L", -1, 0], ["L", 0, -1], ["L", 0, 1]],
      "targets": [[6, [["L", -1, 1], ["L", -1, 2], ["L", 0, 1]], [], [["-", 2, -1]]]],
      "boundary": [-2, 4, -3, 3],
      "wall": [3, -2]
    }
  ]
};
const exec_2r_3c_v1_15 = {
  "environment": "rectangle",
  "number_of_robots": 2,
  "number_of_colors": 3,
  "visibility_range": 1,
  "all_color_letters": [
    ["F", 255],
    ["L", 16711680],
    ["R", 32768]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": true,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size":[-4,4,-4,4],"obstacles":null}],
  "goals": [
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[4, [["F", 0, 0], ["R", -1, 0]], [], []]],
      "boundary": [-2, 3, -2, 2],
      "wall": [2, null]
    },
    {
      "initial_positions": [["R", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -2, 0], ["R", -1, 0]],
      "targets": [[4, [["F", -1, 1], ["L", -2, 1]], [], []]],
      "boundary": [-3, 2, -1, 2],
      "wall": [1, null]
    },
    {
      "initial_positions": [["F", 1, 0], ["R", 0, 0]],
      "targets": [[4, [["L", 1, -1], ["F", 0, -1]], [], [["R", -1, 0], ["F", 0, 0]]]],
      "boundary": [-3, 2, -3, 1],
      "wall": [-2, -2]
    },
    {
      "initial_positions": [["L", 0, -1], ["F", -1, -1]],
      "targets": [[1, [["L", 1, -1], ["F", 0, -1]], [], []]],
      "boundary": [-2, 2, -3, 0],
      "wall": [null, -2]
    },
    {
      "initial_positions": [["F", -2, -1], ["L", -1, -1]],
      "targets": [[4, [["R", -2, -1], ["F", -1, -1]], [], [["L", 0, -1]]]],
      "boundary": [-3, 2, -3, 1],
      "wall": [1, -2]
    },
    {
      "initial_positions": [["F", -1, 0], ["R", 0, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["F", 2, 0], ["R", 1, 0]],
      "targets": [[3, [["R", 0, 2], ["L", 0, 1]], [], [["R", 0, 0], ["F", 1, 0]]]],
      "boundary": [-2, 3, -2, 3],
      "wall": [-1, -1]
    },
    {
      "initial_positions": [["R", 0, 1], ["L", -1, 1]],
      "targets": [[1, [["R", 1, 1], ["L", 0, 1]], [], []]],
      "boundary": [-2, 2, 0, 3],
      "wall": [null, 2]
    },
    {
      "initial_positions": [["L", -1, -1], ["R", -1, 0]],
      "targets": [[3, [["L", 1, 1], ["F", 0, 1]], [], [["R", -1, 1], ["L", -1, 0]]]],
      "boundary": [-3, 2, -2, 3],
      "wall": [-2, 2]
    },
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["F", -2, 0], ["L", -1, 0]],
      "targets": [[4, [["F", -1, 0], ["R", -2, 0]], [], [["L", 0, 0]]]],
      "boundary": [-3, 2, -3, 1],
      "wall": [1, -2]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[4, [["R", -1, 0], ["R", 0, 0]], [], [["L", 1, 0], ["F", 0, 0]]]],
      "boundary": [-2, 3, -2, 2],
      "wall": [2, 1]
    },
    {
      "initial_positions": [["R", 0, 0], ["R", 1, 0]],
      "targets": [[1, [["R", -1, 0], ["R", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["R", 2, 0], ["R", 1, 0]],
      "targets": [[4, [["F", 0, -3], ["F", 0, -2]], [], [["R", 0, 0], ["R", 1, 0]]]],
      "boundary": [-2, 3, -4, 2],
      "wall": [-1, 1]
    },
    {
      "initial_positions": [["F", 0, 1], ["F", 0, 2]],
      "targets": [[2, [["F", 1, 1], ["R", 2, 1]], [], []]],
      "boundary": [-2, 3, 0, 3],
      "wall": [-1, null]
    }
  ]
};

const exec_2r_3c_v1_10 = {
  "environment": "rectangle",
  "number_of_robots": 2,
  "number_of_colors": 3,
  "visibility_range": 1,
  "all_color_letters": [
    ["F", 255],
    ["L", 16711680],
    ["R", 32768]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": true,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size":[-4,4,-4,4],"obstacles":null}],
  "goals": [
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[4, [["F", 0, 0], ["R", -1, 0]], [], []]],
      "boundary": [-2, 3, -2, 2],
      "wall": [2, null]
    },
    {
      "initial_positions": [["R", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -2, 0], ["R", -1, 0]],
      "targets": [[4, [["F", -1, 1], ["L", -2, 1]], [], []]],
      "boundary": [-3, 2, -1, 2],
      "wall": [1, null]
    },
    {
      "initial_positions": [["F", 1, 0], ["R", 0, 0]],
      "targets": [[4, [["L", 1, -1], ["F", 0, -1]], [], [["R", -1, 0], ["F", 0, 0]]]],
      "boundary": [-3, 2, -3, 1],
      "wall": [-2, -2]
    },
    {
      "initial_positions": [["L", 0, -1], ["F", -1, -1]],
      "targets": [[1, [["L", 1, -1], ["F", 0, -1]], [], []]],
      "boundary": [-2, 2, -3, 0],
      "wall": [null, -2]
    },
    {
      "initial_positions": [["F", -2, -1], ["L", -1, -1]],
      "targets": [[4, [["R", -2, -1], ["F", -1, -1]], [], [["L", 0, -1]]]],
      "boundary": [-3, 2, -3, 1],
      "wall": [1, -2]
    },
    {
      "initial_positions": [["F", -1, 0], ["R", 0, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["F", 2, 0], ["R", 1, 0]],
      "targets": [[3, [["R", 0, 2], ["L", 0, 1]], [], [["R", 0, 0], ["F", 1, 0]]]],
      "boundary": [-2, 3, -2, 3],
      "wall": [-1, -1]
    },
    {
      "initial_positions": [["R", 0, 1], ["L", -1, 1]],
      "targets": [[1, [["R", 1, 1], ["L", 0, 1]], [], []]],
      "boundary": [-2, 2, 0, 3],
      "wall": [null, 2]
    },
    {
      "initial_positions": [["F", -2, 0], ["L", -1, 0]],
      "targets": [[4, [["F", -1, 0], ["R", -2, 0]], [], [["L", 0, 0]]]],
      "boundary": [-3, 2, -3, 1],
      "wall": [1, -2]
    },
    {
      "initial_positions": [["L", 0, -1], ["R", 0, 0]],
      "targets": [[3, [["F", 1, 1], ["F", 2, 1]], [], [["R", 0, 1], ["L", 0, 0]]]],
      "boundary": [-2, 3, -2, 3],
      "wall": [-1, 2]
    },
    {
      "initial_positions": [["F", 1, 0], ["F", 2, 0]],
      "targets": [[2, [["F", 1, -1], ["R", 1, -2]], [], []]],
      "boundary": [0, 3, -3, 2],
      "wall": [null, 1]
    }
  ]
};

const exec_2r_3c_v1_16 = {
  "environment": "rectangle",
  "number_of_robots": 2,
  "number_of_colors": 3,
  "visibility_range": 1,
  "all_color_letters": [
    ["F", 255],
    ["L", 16711680],
    ["R", 32768]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": true,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size":[-4,4,-4,4],"obstacles":null}],
  "goals": [
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[4, [["F", 0, 0], ["R", -1, 0]], [], []]],
      "boundary": [-2, 3, -2, 2],
      "wall": [2, null]
    },
    {
      "initial_positions": [["R", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -2, 0], ["R", -1, 0]],
      "targets": [[4, [["F", -1, 1], ["L", -2, 1]], [], []]],
      "boundary": [-3, 2, -1, 2],
      "wall": [1, null]
    },
    {
      "initial_positions": [["F", 1, 0], ["R", 0, 0]],
      "targets": [[4, [["L", 1, -1], ["F", 0, -1]], [], [["R", -1, 0], ["F", 0, 0]]]],
      "boundary": [-3, 2, -3, 1],
      "wall": [-2, -2]
    },
    {
      "initial_positions": [["L", 0, -1], ["F", -1, -1]],
      "targets": [[1, [["L", 1, -1], ["F", 0, -1]], [], []]],
      "boundary": [-2, 2, -3, 0],
      "wall": [null, -2]
    },
    {
      "initial_positions": [["F", -2, -1], ["L", -1, -1]],
      "targets": [[4, [["R", -2, -1], ["F", -1, -1]], [], [["L", 0, -1]]]],
      "boundary": [-3, 2, -3, 1],
      "wall": [1, -2]
    },
    {
      "initial_positions": [["F", -1, 0], ["R", 0, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["F", 2, 0], ["R", 1, 0]],
      "targets": [[3, [["R", 0, 2], ["L", 0, 1]], [], [["R", 0, 0], ["F", 1, 0]]]],
      "boundary": [-2, 3, -2, 3],
      "wall": [-1, -1]
    },
    {
      "initial_positions": [["R", 0, 1], ["L", -1, 1]],
      "targets": [[1, [["R", 1, 1], ["L", 0, 1]], [], []]],
      "boundary": [-2, 2, 0, 3],
      "wall": [null, 2]
    },
    {
      "initial_positions": [["L", -1, -1], ["R", -1, 0]],
      "targets": [[4, [["F", -1, 0], ["F", -1, -1]], [], [["R", -1, 1], ["L", -1, 0]]]],
      "boundary": [-3, 1, -2, 3],
      "wall": [-2, 2]
    },
    {
      "initial_positions": [["F", -2, 0], ["L", -1, 0]],
      "targets": [[4, [["F", -1, 0], ["R", -2, 0]], [], [["L", 0, 0]]]],
      "boundary": [-3, 2, -3, 1],
      "wall": [1, -2]
    },
    {
      "initial_positions": [["F", 0, 1], ["F", 0, 2]],
      "targets": [[2, [["F", 1, 1], ["R", 2, 1]], [], []]],
      "boundary": [-2, 3, 0, 3],
      "wall": [-1, null]
    }
  ]
};
const exec_2r_3c_v1_17 = {
  "environment": "rectangle",
  "number_of_robots": 2,
  "number_of_colors": 3,
  "visibility_range": 1,
  "all_color_letters": [
    ["F", 255],
    ["L", 16711680],
    ["R", 32768]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": true,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size":[-4,4,-4,4],"obstacles":null}],
  "goals": [
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[4, [["F", 0, 0], ["R", -1, 0]], [], []]],
      "boundary": [-2, 3, -2, 2],
      "wall": [2, null]
    },
    {
      "initial_positions": [["R", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -2, 0], ["R", -1, 0]],
      "targets": [[4, [["F", -1, 1], ["L", -2, 1]], [], []]],
      "boundary": [-3, 2, -1, 2],
      "wall": [1, null]
    },
    {
      "initial_positions": [["F", 1, 0], ["R", 0, 0]],
      "targets": [[4, [["L", 1, -1], ["F", 0, -1]], [], [["R", -1, 0], ["F", 0, 0]]]],
      "boundary": [-3, 2, -3, 1],
      "wall": [-2, -2]
    },
    {
      "initial_positions": [["L", 0, -1], ["F", -1, -1]],
      "targets": [[1, [["L", 1, -1], ["F", 0, -1]], [], []]],
      "boundary": [-2, 2, -3, 0],
      "wall": [null, -2]
    },
    {
      "initial_positions": [["F", -2, -1], ["L", -1, -1]],
      "targets": [[4, [["R", -2, -1], ["F", -1, -1]], [], [["L", 0, -1]]]],
      "boundary": [-3, 2, -3, 1],
      "wall": [1, -2]
    },
    {
      "initial_positions": [["F", -1, 0], ["R", 0, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 2],
      "wall": [null, 1]
    },
    {
      "initial_positions": [["F", 2, 0], ["R", 1, 0]],
      "targets": [[3, [["R", 0, 2], ["L", 0, 1]], [], [["R", 0, 0], ["F", 1, 0]]]],
      "boundary": [-2, 3, -2, 3],
      "wall": [-1, -1]
    },
    {
      "initial_positions": [["R", 0, 1], ["L", -1, 1]],
      "targets": [[1, [["R", 1, 1], ["L", 0, 1]], [], []]],
      "boundary": [-2, 2, 0, 3],
      "wall": [null, 2]
    },
    {
      "initial_positions": [["L", -1, -1], ["R", -1, 0]],
      "targets": [[4, [["F", -1, 0], ["F", -1, -1]], [], [["L", -1, 0], ["R", -1, 1]]]],
      "boundary": [-3, 1, -2, 3],
      "wall": [-2, 2]
    },
    {
      "initial_positions": [["F", -2, 0], ["L", -1, 0]],
      "targets": [[4, [["F", -1, 0], ["R", -2, 0]], [], [["L", 0, 0]]]],
      "boundary": [-3, 2, -3, 1],
      "wall": [1, -2]
    },
    {
      "initial_positions": [["F", 0, 1], ["F", 0, 2]],
      "targets": [[3, [["F", 1, 0], ["R", 2, 0]], [], []]],
      "boundary": [-2, 3, -1, 3],
      "wall": [-1, null]
    }
  ]
};
const exec_2r_3c_v1_11 = {
  "environment": "rectangle",
  "number_of_robots": 2,
  "number_of_colors": 3,
  "visibility_range": 1,
  "all_color_letters": [
    ["F", 255],
    ["L", 16711680],
    ["R", 32768]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": true,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size":[-4,4,-4,4],"obstacles":null}],
  "goals": [
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["R", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", 0, 0], ["L", 1, 0]],
      "targets": [[5, [["R", 0, 2], ["F", 1, 2]], [], [["L", 2, 0], ["F", 1, 0]]]],
      "boundary": [-1, 4, -1, 3],
      "wall": [3, null]
    },
    {
      "initial_positions": [["F", 0, 0], ["R", -1, 0]],
      "targets": [[4, [["F", -1, -1], ["L", 0, -1]], [], [["R", -2, 0], ["F", -1, 0]]]],
      "boundary": [-4, 1, -2, 1],
      "wall": [-3, null]
    },
    {
      "initial_positions": [["R", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -2, 1],
      "wall": [null, -1]
    },
    {
      "initial_positions": [["F", -2, 0], ["R", -1, 0]],
      "targets": [[5, [["F", -1, 2], ["R", -2, 2]], [], [["R", 0, 0], ["F", -1, 0]]]],
      "boundary": [-3, 2, -2, 3],
      "wall": [1, -1]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[5, [["F", 0, 2], ["R", -1, 2]], [], [["-", 1, 2], ["L", 1, 0], ["F", 0, 0]]]],
      "boundary": [-2, 3, -1, 4],
      "wall": [2, 3]
    }
  ]
};

const exec_2r_3c_v1_12 = {
  "environment": "rectangle",
  "number_of_robots": 2,
  "number_of_colors": 3,
  "visibility_range": 1,
  "all_color_letters": [
    ["F", 255],
    ["L", 16711680],
    ["R", 32768]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": true,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size":[-4,4,-4,4],"obstacles":null}],
  "goals": [
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[4, [["F", 0, 0], ["R", -1, 0]], [], []]],
      "boundary": [-2, 3, -1, 2],
      "wall": [2, null]
    },
    {
      "initial_positions": [["R", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", -2, 0], ["R", -1, 0]],
      "targets": [[4, [["F", -1, 1], ["L", -2, 1]], [], []]],
      "boundary": [-3, 2, -1, 2],
      "wall": [1, null]
    },
    {
      "initial_positions": [["F", 1, 0], ["R", 0, 0]],
      "targets": [[4, [["L", 1, -1], ["F", 0, -1]], [], [["R", -1, 0], ["F", 0, 0]]]],
      "boundary": [-3, 2, -3, 1],
      "wall": [-2, -2]
    },
    {
      "initial_positions": [["L", 0, -1], ["F", -1, -1]],
      "targets": [[1, [["L", 1, -1], ["F", 0, -1]], [], []]],
      "boundary": [-2, 2, -3, 0],
      "wall": [null, -2]
    },
    {
      "initial_positions": [["F", -2, -1], ["L", -1, -1]],
      "targets": [[5, [["F", -2, 1], ["R", -1, 1]], [], [["L", 0, -1], ["F", -1, -1]]]],
      "boundary": [-3, 2, -3, 2],
      "wall": [1, -2]
    }
  ]
};

const exec_2r_3c_v1_13 = {
  "environment": "rectangle",
  "number_of_robots": 2,
  "number_of_colors": 3,
  "visibility_range": 1,
  "all_color_letters": [
    ["F", 255],
    ["L", 16711680],
    ["R", 32768]
  ],
  "obstacle": null,
  "exclude_obstacles_near_walls": false,
  "opacity": true,
  "generation_mode": {
    "ProgressiveValidationByLevels": 0
  },
  "grids_to_test": [{"size":[-4,4,-4,4],"obstacles":null}],
  "goals": [
    {
      "initial_positions": [["L", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["L", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["R", 0, 0], ["F", -1, 0]],
      "targets": [[1, [["R", 1, 0], ["F", 0, 0]], [], []]],
      "boundary": [-2, 2, -1, 1],
      "wall": [null, null]
    },
    {
      "initial_positions": [["F", 0, 0], ["L", 1, 0]],
      "targets": [[5, [["R", 0, 2], ["F", 1, 2]], [], []]],
      "boundary": [-1, 4, -1, 3],
      "wall": [3, null]
    },
    {
      "initial_positions": [["F", 0, 0], ["R", -1, 0]],
      "targets": [[4, [["F", -1, -1], ["L", 0, -1]], [], [["R", -2, 0], ["F", -1, 0]]]],
      "boundary": [-4, 1, -2, 1],
      "wall": [-3, null]
    },
    {
      "initial_positions": [["F", -1, 0], ["L", 0, 0]],
      "targets": [[6, [["R", -1, 0], ["F", -1, 1]], [], [["-", 1, 2], ["L", 1, 0], ["F", 0, 0]]]],
      "boundary": [-2, 3, -1, 4],
      "wall": [2, 3]
    }
  ]
};

const algorithmPresets = [
  // ═══════════════════════════════════════════════════
  //  2r-3c-v1 (2 robots · 3 colors · visibility 1)
  // ═══════════════════════════════════════════════════
  {
    title: "2R-3C-V1 | Ex A1 ★ Algo1",
    description: "Go on a line, return on next line (horizontal sweep pattern; base paper → Algo1).",
    data: exec_2r_3c_v1_1
  },
  {
    title: "2R-3C-V1 | Ex A2",
    description: "Go on a line, return on next line (vertical sweep pattern variant of Ex A1).",
    data: exec_2r_3c_v1_2
  },
  {
    title: "2R-3C-V1 | Ex A3",
    description: "Sweep and return on same line; Group 4: vertical realignment at corners.",
    data: exec_2r_3c_v1_3
  },

  {
    title: "2R-3C-V1 | Ex A4",
    description: "Sweep and return on same line; Group 3: sweeps top wall line (goals 12-16) then vertical realignment.",
    data: exec_2r_3c_v1_4
  },
  {
    title: "2R-3C-V1 | Ex A5 (Ex A4.1)",
    description: "Sweep and return on same line; Group 3: split corner transitions into 2 intermediate goals.",
    data: exec_2r_3c_v1_5
  },
  {
    title: "2R-3C-V1 | Ex A6",
    description: "Sweep and return on same line; Group 2: vertical realignment alternating sweep axes at corners.",
    data: exec_2r_3c_v1_6
  },
  {
    title: "2R-3C-V1 | Ex A7",
    description: "Sweep and return on same line; Group 1: horizontal realignment keeping sweep on same axis.",
    data: exec_2r_3c_v1_7
  },

  {
    title: "2R-3C-V1 | Ex A8 (Ex A3.1)",
    description: "Sweep and return on same line; Group 4: like Ex A3 but returns on next line at distance 2 wall sweep.",
    data: exec_2r_3c_v1_8
  },
  {
    title: "2R-3C-V1 | Ex A9 (Ex A4.1)",
    description: "Sweep and return on same line; Group 3: like Ex A4 but returns on next line at bottom wall.",
    data: exec_2r_3c_v1_9
  },
  {
    title: "2R-3C-V1 | Ex A10 (Ex A5.1)",
    description: "Sweep and return on same line; Group 3 reference: vertical alignment alternating axes.",
    data: exec_2r_3c_v1_10
  },
  {
    title: "2R-3C-V1 | Ex A11 | Ressort",
    description: "Spring-like sweep pattern (jump 2 lines, return 1 back) along the same axis.",
    data: exec_2r_3c_v1_11
  },
  {
    title: "2R-3C-V1 | Ex A12 (Ex A7.1) ",
    description: "Variation of Ex A7 with modified color states at goal 7 (F, R instead of L, F).",
    data: exec_2r_3c_v1_12
  },
  {
    title: "2R-3C-V1 | Ex A13 | Double Ressort",
    description: "Spring-like sweep pattern alternating axes (vertical/horizontal) at each corner.",
    data: exec_2r_3c_v1_13
  },
  {
    title: "2R-3C-V1 | Ex A14 ⚠️ BAD V1 + 2steps",
    description: "⚠️ BAD — Go line, return next line (horizontal robots format; cyclic, does not complete exploration).",
    data: exec_2r_3c_v1_14
  },
  {
    title: "2R-3C-V1 | Ex A15 ⚠️ BAD V1 +3steps",
    description: "⚠️ BAD — Go line, return next line (version 1 with 3 extra steps; cyclic, does not complete exploration).",
    data: exec_2r_3c_v1_15
  },
  {
    title: "2R-3C-V1 | Ex A16 ⚠️ BAD V2 + 2steps",
    description: "⚠️ BAD — Version 2 with 2 extra steps (cyclic, does not complete exploration).",
    data: exec_2r_3c_v1_16
  },
  {
    title: "2R-3C-V1 | Ex A17 ⚠️ BAD V2 + 3steps",
    description: "⚠️ BAD — Version 2 with 3 extra steps (cyclic, does not complete exploration).",
    data: exec_2r_3c_v1_17
  },

  // ═══════════════════════════════════════════════════
  //  2r-2c-v2 (2 robots · 2 colors · visibility 2)
  // ═══════════════════════════════════════════════════
  /*{
    title: "2R-2C-V2 | Ex B1 ★ Algo2",
    description: "Go on a line, return on next line (base paper → Algo2).",
    data: exec_2r_2c_v2_1
  },*/
  {
    title: "2R-2C-V2 | Ex B1 | transparent robots",
    description: "Horizontal sweep, go on line, return next line with complex goals (base paper → Algo2).",
    data: exec_2r_2c_v2_4
  },
  {
    title: "2R-2C-V2 | Ex B2 ★ Algo2 | opaque robots",
    description: "Horizontal sweep, go on line, return next line with complex goals (base paper → Algo2).",
    data: exec_2r_2c_v2_2
  },
  {
    title: "2R-2C-V2 | Ex B3 | transparent robots",
    description: "Vertical sweep pattern, go on a line, return on next line (extended visibility variant).",
    data: exec_2r_2c_v2_5
  },
  {
    title: "2R-2C-V2 | Ex B4 | opaque robots",
    description: "Vertical sweep pattern, go on a line, return on next line (extended visibility variant).",
    data: exec_2r_2c_v2_3
  },

  // ═══════════════════════════════════════════════════
  //  3r-1c-v2 (3 robots · 1 color · visibility 2)
  // ═══════════════════════════════════════════════════
  {
    title: "3R-1C-V2 | Ex C1 | transparent robots",
    description: "Go on a line, return on next line with 3 robots (base paper → Algo3).",
    data: exec_3r_1c_v2_3
  },
  {
    title: "3R-1C-V2 | Ex C2 ★ Algo3 | opaque robots",
    description: "Go on a line, return on next line with 3 robots (base paper → Algo3).",
    data: exec_3r_1c_v2_1
  },
  {
    title: "3R-1C-V2 | Ex C3 | transparent robots",
    description: "Sweep central line and return on same line with 3 robots.",
    data: exec_3r_1c_v2_4
  },
  {
    title: "3R-1C-V2 | Ex C4 | opaque robots",
    description: "Sweep central line and return on same line with 3 robots.",
    data: exec_3r_1c_v2_2
  }
];
