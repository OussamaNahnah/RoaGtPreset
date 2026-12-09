// Default goals configuration
// This file can be overwritten by the Rust server with actual goals
let defaultSimulationConfigList = {
    goals: [
        {
            initial_positions: [["L",0,0],["F",-1,0]],
            targets: [[1,[["L",1,0],["F",0,0]],[],[]]],
            boundary: [-2,2,-1,1],
            wall: [null,null]
        },
        {
            initial_positions: [["R",0,0],["F",-1,0]],
            targets: [[1,[["R",1,0],["F",0,0]],[],[]]],
            boundary: [-2,2,-1,1],
            wall: [null,null]
        },
        {
            initial_positions: [["F",0,0],["L",1,0]],
            targets: [[5,[["R",0,2],["F",1,2]],[],[]]],
            boundary: [-1,4,-1,3],
            wall: [3,null]
        },
        {
            initial_positions: [["F",0,0],["R",-1,0]],
            targets: [[4,[["F",-1,-1],["L",0,-1]],[],[["R",-2,0],["F",-1,0]]]],
            boundary: [-4,1,-2,1],
            wall: [-3,null]
        },
        {
            initial_positions: [["F",-1,0],["L",0,0]],
            targets: [[6,[["R",-1,0],["F",-1,1]],[],[["-",1,2],["L",1,0],["F",0,0]]]],
            boundary: [-2,3,-1,4],
            wall: [2,3]
        },
    ]
};
