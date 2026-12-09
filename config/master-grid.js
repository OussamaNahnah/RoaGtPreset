// === MASTER GRID ===
// Self-contained module. Only external dependency:
//   - window.activeSimulationConfigs  (read-only, set by goals-simulator.js)
//   - window.letterColorMap           (set by index.html inline script)
//   - window.refreshMovementGoalSelect (exported below, called by goals-simulator.js)

(function () {
  // --- Constants ---
  const CANVAS_SIZE = 300;
  const SCALE = 25;
  const OFFSET = CANVAS_SIZE / 2;

  // --- State ---
  let boundary = { xmin: -6, xmax: 6, ymin: -6, ymax: 6 };
  let robots = [];
  let obstacles = []; // static [char, x, y] of the selected grid
  const OBSTACLE_CHARS = new Set(["O", "T", "W"]);
  const OPAQUE_CHARS = new Set(["O", "W"]); // T is transparent
  const OBSTACLE_COLORS = { O: "#FFA500", T: "#808080", W: "#000000" };
  let cornerRotation = 0; // clockwise rotation from the selected goal
  let currentGridObj = null; // currently selected grid object with size, obstacles, and initial_configurations
  let initialized = false;
  let animating = false; // true while a step animation is running
  let skipAnim = false; // set true mid-animation to snap to end
  let ctx_anim = null;  // canvas context reused by animation helpers
  let pendingGoalBox = null; // { corners, goalIndex } of the NEXT matching goal, drawn persistently after each step
  let history = [];           // ring-buffer of up to 100 previous robot snapshots
  const HISTORY_MAX = 100;
  let playing = false;    // true when auto-play is active
  let playTimer = null;   // setInterval handle
  let trailMode = false;  // when true draw movement lines instead of (or over) dots
  let ghostMode = false;  // when true draw a single swarm-centroid path line across all steps
  let trajectories = [];  // [{goalIndex, segments:[{fx,fy,tx,ty}]}] — one entry per applied step
  let showAutomaton = false;   // show goal-transition automaton diagram
  let automatonCache = null;   // [{from,to}] — invalidated when goals change
  let activeGoalIdx = -1;     // currently highlighted node in automaton

  // --- Coordinate helpers ---
  function worldToCanvas(x, y) {
    return { cx: OFFSET + x * SCALE, cy: OFFSET - y * SCALE };
  }

  function isWithinBoundary(x, y) {
    return !crossesWall(x, y);
  }

  // Periodic bounds are valid cells, inclusive; solid bounds remain wall cells.
  function topology() {
    const mode = document.getElementById('environment')?.value || 'rectangle';
    const closed = mode === 'torus' || mode === 'klein_x' || mode === 'klein_y' || mode === 'projective';
    return { x: closed || mode === 'cylinder_x' || mode === 'mobius_x',
      y: closed || mode === 'cylinder_y' || mode === 'mobius_y',
      twistX: mode === 'mobius_x' || mode === 'klein_x' || mode === 'projective',
      twistY: mode === 'mobius_y' || mode === 'klein_y' || mode === 'projective' };
  }

  // Order: X min, X max, Y min, Y max. Open preview edges are not walls.
  function physicalEdges() {
    const mode = document.getElementById('environment')?.value || 'rectangle';
    const open = {
      infinite: [0, 1, 2, 3], strip_x: [2, 3], strip_y: [0, 1],
      open_xmin: [0], open_xmax: [1], open_ymin: [2], open_ymax: [3],
      cylinder_x: [0, 1], cylinder_y: [2, 3], mobius_x: [0, 1], mobius_y: [2, 3], torus: [0, 1, 2, 3],
      klein_x: [0, 1, 2, 3], klein_y: [0, 1, 2, 3], projective: [0, 1, 2, 3],
      wall_xmin: [1, 2, 3], wall_xmax: [0, 2, 3],
      wall_ymin: [0, 1, 3], wall_ymax: [0, 1, 2],
      corner_xmin_ymin: [1, 3], corner_xmin_ymax: [1, 2],
      corner_xmax_ymin: [0, 3], corner_xmax_ymax: [0, 2],
    }[mode] || [];
    return [0, 1, 2, 3].map(index => !open.includes(index));
  }

  function crossesWall(x, y) {
    const walls = physicalEdges();
    return (walls[0] && x <= boundary.xmin) || (walls[1] && x >= boundary.xmax) ||
      (walls[2] && y <= boundary.ymin) || (walls[3] && y >= boundary.ymax);
  }

  function wallMatches(axis, absolute, positions, visibility) {
    const walls = physicalEdges();
    const index = axis === 'x' ? 0 : 2;
    const min = boundary[axis + 'min'], max = boundary[axis + 'max'];
    if (absolute !== null) return (walls[index] && absolute === min) || (walls[index + 1] && absolute === max);
    return !positions.some(robot => {
      const value = robot[axis === 'x' ? 1 : 2];
      return (walls[index] && value - min <= visibility) ||
        (walls[index + 1] && max - value <= visibility);
    });
  }

  function wrapAxis(value, min, max) {
    const period = max - min + 1;
    return min + ((value - min) % period + period) % period;
  }

  function wrapPosition(x, y) {
    const periodic = topology();
    // Double-seam moves use X then Y, including transverse reflection.
    if (periodic.twistX && Math.abs(Math.floor((x - boundary.xmin) / (boundary.xmax - boundary.xmin + 1))) % 2) {
      y = boundary.ymin + boundary.ymax - y;
    }
    if (periodic.twistY && Math.abs(Math.floor((y - boundary.ymin) / (boundary.ymax - boundary.ymin + 1))) % 2) {
      x = boundary.xmin + boundary.xmax - x;
    }
    return [periodic.x ? wrapAxis(x, boundary.xmin, boundary.xmax) : x,
      periodic.y ? wrapAxis(y, boundary.ymin, boundary.ymax) : y];
  }

  function relativePosition(x, y, refX, refY) {
    const periodic = topology();
    if (periodic.twistX || periodic.twistY) {
      // Nearby copies of the fundamental rectangle. Crossing an odd number
      // of twisted seams reflects the transverse coordinate. Enumerating both
      // axes also handles neighbors across two seams on closed surfaces.
      const width = boundary.xmax - boundary.xmin + 1;
      const height = boundary.ymax - boundary.ymin + 1;
      const centerX = Math.round((refX - x) / width);
      const centerY = Math.round((refY - y) / height);
      const lapsX = periodic.x ? [centerX - 2, centerX - 1, centerX, centerX + 1, centerX + 2] : [0];
      const lapsY = periodic.y ? [centerY - 2, centerY - 1, centerY, centerY + 1, centerY + 2] : [0];
      let best = [x - refX, y - refY], distance = Math.abs(x - refX) + Math.abs(y - refY);
      for (const lapX of lapsX) {
        for (const lapY of lapsY) {
          const px = (periodic.twistY && Math.abs(lapY) % 2 ? boundary.xmin + boundary.xmax - x : x) + lapX * width;
          const py = (periodic.twistX && Math.abs(lapX) % 2 ? boundary.ymin + boundary.ymax - y : y) + lapY * height;
          const delta = [px - refX, py - refY];
          const length = Math.abs(delta[0]) + Math.abs(delta[1]);
          if (length < distance) { best = delta; distance = length; }
        }
      }
      return best;
    }
    const nearest = (delta, period) => delta - Math.floor(delta / period + 0.5) * period;
    return [periodic.x ? nearest(x - refX, boundary.xmax - boundary.xmin + 1) : x - refX,
      periodic.y ? nearest(y - refY, boundary.ymax - boundary.ymin + 1) : y - refY];
  }

  function samePosition(x, y, otherX, otherY) {
    // Goal coordinates are vectors in one local chart, not absolute surface points.
    if (topology().twistX || topology().twistY) return x === otherX && y === otherY;
    const [dx, dy] = relativePosition(x, y, otherX, otherY);
    return dx === 0 && dy === 0;
  }

  // --- Drawing ---
  function drawGrid(ctx) {
    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    ctx.strokeStyle = "#e8e8e8";
    ctx.lineWidth = 1;
    for (let i = -12; i <= 12; i++) {
      if (i === 0) continue;
      const { cx } = worldToCanvas(i, 0);
      ctx.beginPath(); ctx.moveTo(cx + 0.5, 0); ctx.lineTo(cx + 0.5, CANVAS_SIZE); ctx.stroke();
      const { cy } = worldToCanvas(0, i);
      ctx.beginPath(); ctx.moveTo(0, cy + 0.5); ctx.lineTo(CANVAS_SIZE, cy + 0.5); ctx.stroke();
    }

    ctx.strokeStyle = "#b0b0b0";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, OFFSET + 0.5); ctx.lineTo(CANVAS_SIZE, OFFSET + 0.5); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(OFFSET + 0.5, 0); ctx.lineTo(OFFSET + 0.5, CANVAS_SIZE); ctx.stroke();
  }

  function drawBoundary(ctx) {
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 2;
    ctx.setLineDash([]);
    const { cx: x0 } = worldToCanvas(boundary.xmin, 0);
    const { cx: x1 } = worldToCanvas(boundary.xmax, 0);
    const { cy: y0 } = worldToCanvas(0, boundary.ymax);
    const { cy: y1 } = worldToCanvas(0, boundary.ymin);
    const environment = document.getElementById('environment')?.value || 'rectangle';
    const connectedX = environment === 'cylinder_x' || environment === 'torus';
    const connectedY = environment === 'cylinder_y' || environment === 'torus';
    // X connections join the left/right edges; Y connections join top/bottom.
    const edges = [
      [x0, y0, x0, y1, connectedX || !physicalEdges()[0]],
      [x1, y0, x1, y1, connectedX || !physicalEdges()[1]],
      [x0, y0, x1, y0, connectedY || !physicalEdges()[3]],
      [x0, y1, x1, y1, connectedY || !physicalEdges()[2]],
    ];
    ctx.save();
    edges.forEach(([fromX, fromY, toX, toY, connected]) => {
      ctx.setLineDash(connected ? [6, 5] : []);
      ctx.beginPath();
      ctx.moveTo(fromX, fromY);
      ctx.lineTo(toX, toY);
      ctx.stroke();
    });
    if (topology().twistX || topology().twistY) {
      ctx.setLineDash([]);
      ctx.fillStyle = '#2563eb';
      ctx.font = 'bold 16px sans-serif';
      ctx.textAlign = 'center';
      if (topology().twistX) {
        ctx.fillText('↑', x0 + 10, (y0 + y1) / 2);
        ctx.fillText('↓', x1 - 10, (y0 + y1) / 2);
      }
      if (topology().twistY) {
        ctx.fillText('→', (x0 + x1) / 2, y0 + 16);
        ctx.fillText('←', (x0 + x1) / 2, y1 - 6);
      }
    }
    ctx.restore();
  }

  function drawObstacles(ctx) {
    obstacles.forEach(([c, x, y]) => {
      const { cx, cy } = worldToCanvas(x, y);
      ctx.globalAlpha = 1.0;
      ctx.fillStyle = OBSTACLE_COLORS[c] || "#808080";
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.setLineDash([]);
      ctx.strokeStyle = "#000";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.font = "bold 12px Arial";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(c, cx, cy);
    });
  }

  function drawRobots(ctx) {
    const colorMap = window.letterColorMap || {};
    const fallback = (typeof simConfig !== 'undefined' && simConfig.colors) ? simConfig.colors : {};
    robots.forEach(([color, x, y]) => {
      const { cx, cy } = worldToCanvas(x, y);
      const inBounds = isWithinBoundary(x, y);
      ctx.globalAlpha = 1.0;
      ctx.fillStyle = colorMap[color] || fallback[color] || "gray";
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.setLineDash([]);
      ctx.strokeStyle = inBounds ? "#000" : "#e53935";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.font = "bold 12px Arial";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(color, cx, cy);
    });
  }

  function canRotateStart() {
    return !animating && !playing && history.length === 0 && robots.length > 0 && !hasGridInits();
  }

  function updateRotateButton() {
    const button = document.getElementById('rotate-current-robots-btn');
    if (button) button.hidden = !canRotateStart();
  }

  function render() {
    updateRotateButton();
    const canvas = document.getElementById("movement-grid-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    drawGrid(ctx);
    drawBoundary(ctx);
    drawObstacles(ctx);
    if (trailMode && trajectories.length > 0) drawTrajectories(ctx, 0.75);
    if (ghostMode && trajectories.length > 0) drawGhost(ctx);
    drawRobots(ctx);
    const showBox = document.getElementById('show-goal-box')?.checked !== false;
    if (showBox && pendingGoalBox) drawGoalBoundaryBox(ctx, pendingGoalBox, 1);
    if (showAutomaton) drawAutomaton();
  }

  // --- Animation helpers ---

  // Draw an explicit robot list at a given alpha using ctx_anim.
  function drawListFX(list, alpha) {
    if (alpha <= 0) return;
    const colorMap = window.letterColorMap || {};
    list.forEach(([color, x, y]) => {
      const { cx, cy } = worldToCanvas(x, y);
      const inBounds = isWithinBoundary(x, y);
      ctx_anim.globalAlpha = alpha;
      ctx_anim.fillStyle = colorMap[color] || 'gray';
      ctx_anim.beginPath(); ctx_anim.arc(cx, cy, 8, 0, Math.PI * 2); ctx_anim.fill();
      ctx_anim.setLineDash([]);
      ctx_anim.strokeStyle = inBounds ? '#000' : '#e53935';
      ctx_anim.lineWidth = 2; ctx_anim.stroke();
      ctx_anim.fillStyle = '#fff';
      ctx_anim.font = 'bold 12px Arial';
      ctx_anim.textAlign = 'center'; ctx_anim.textBaseline = 'middle';
      ctx_anim.fillText(color, cx, cy);
      ctx_anim.globalAlpha = 1;
    });
  }

  // Draw the real goal boundary box (rotated + translated into master-grid world coords).
  // goalBox = { corners: [[wx,wy], ...4 corners in order], goalIndex }
  function drawGoalBoundaryBox(ctx, goalBox, alpha) {
    if (!goalBox || alpha <= 0) return;
    const { corners, goalIndex } = goalBox;
    const pts = corners.map(([wx, wy]) => worldToCanvas(wx, wy));

    ctx.save();
    // Light fill to shade the working region
    ctx.globalAlpha = alpha * 0.10;
    ctx.fillStyle = '#1565c0';
    ctx.beginPath();
    ctx.moveTo(pts[0].cx, pts[0].cy);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].cx, pts[i].cy);
    ctx.closePath();
    ctx.fill();

    // Dashed stroke
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = '#1565c0';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(pts[0].cx, pts[0].cy);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].cx, pts[i].cy);
    ctx.closePath();
    ctx.stroke();
    ctx.setLineDash([]);

    // Badge at the top-left canvas corner of the bounding rect
    const minCx = Math.min(...pts.map(p => p.cx));
    const minCy = Math.min(...pts.map(p => p.cy));
    const label = `Goal ${goalIndex + 1}`;
    ctx.font = 'bold 11px Inter, Arial, sans-serif';
    const tw = ctx.measureText(label).width;
    const lpad = 5, lh = 17;
    ctx.fillStyle = '#1565c0';
    ctx.fillRect(minCx, minCy - lh, tw + lpad * 2, lh);
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(label, minCx + lpad, minCy - lh / 2);
    ctx.restore();
  }

  // --- Trail / trajectory drawing ---
  const TRAIL_COLORS = [
    '#1565c0', '#2e7d32', '#e65100', '#6a1b9a',
    '#00838f', '#c62828', '#4527a0', '#558b2f',
    '#f57f17', '#37474f',
  ];

  // Draw accumulated movement lines.
  // newestAlpha: alpha for the last (most recent) trajectory entry.
  function drawTrajectories(ctx, newestAlpha) {
    trajectories.forEach((traj, ti) => {
      const isNewest = ti === trajectories.length - 1;
      const alpha = isNewest ? newestAlpha : 0.55;
      if (alpha <= 0) return;
      const color = TRAIL_COLORS[traj.goalIndex % TRAIL_COLORS.length];
      traj.segments.forEach(({ fx, fy, tx, ty }) => {
        if (fx === tx && fy === ty) return; // stationary robot — skip
        const p1 = worldToCanvas(fx, fy);
        const p2 = worldToCanvas(tx, ty);
        // Line
        ctx.save();
        ctx.globalAlpha = alpha * 0.65;
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.5;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(p1.cx, p1.cy); ctx.lineTo(p2.cx, p2.cy); ctx.stroke();
        // Arrowhead at destination
        ctx.globalAlpha = alpha;
        const ang = Math.atan2(p2.cy - p1.cy, p2.cx - p1.cx);
        const aLen = 9, aWid = 0.38;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(p2.cx, p2.cy);
        ctx.lineTo(p2.cx - aLen * Math.cos(ang - aWid), p2.cy - aLen * Math.sin(ang - aWid));
        ctx.lineTo(p2.cx - aLen * Math.cos(ang + aWid), p2.cy - aLen * Math.sin(ang + aWid));
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });
    });
  }

  // Draw a single continuous path connecting swarm centroids across all steps.
  // Represents the strategy/direction of the whole swarm as one long line.
  function drawGhost(ctx) {
    if (trajectories.length === 0) return;

    // Build centroid path: starting centroid + one centroid per step end.
    // Each trajectory entry has segments [{fx,fy,tx,ty}] — from = start, to = end.
    const points = []; // {cx, cy} in canvas coords

    // Starting centroid (from-positions of first step)
    const first = trajectories[0].segments;
    const sx = first.reduce((s, seg) => s + seg.fx, 0) / first.length;
    const sy = first.reduce((s, seg) => s + seg.fy, 0) / first.length;
    points.push(worldToCanvas(sx, sy));

    // End centroid for every step
    for (const traj of trajectories) {
      const segs = traj.segments;
      const ex = segs.reduce((s, seg) => s + seg.tx, 0) / segs.length;
      const ey = segs.reduce((s, seg) => s + seg.ty, 0) / segs.length;
      points.push(worldToCanvas(ex, ey));
    }

    if (points.length < 2) return;

    const SWARM_PATH_COLOR = '#0369a1';

    ctx.save();

    // Draw the continuous path
    ctx.globalAlpha = 0.80;
    ctx.strokeStyle = SWARM_PATH_COLOR;
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(points[0].cx, points[0].cy);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i].cx, points[i].cy);
    ctx.stroke();

    // Small dot at each centroid waypoint
    ctx.globalAlpha = 0.60;
    ctx.fillStyle = SWARM_PATH_COLOR;
    for (let i = 0; i < points.length - 1; i++) {
      ctx.beginPath();
      ctx.arc(points[i].cx, points[i].cy, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Arrowhead at every segment end (direction indicators)
    ctx.globalAlpha = 0.90;
    ctx.fillStyle = SWARM_PATH_COLOR;
    for (let i = 1; i < points.length; i++) {
      const p1 = points[i - 1], p2 = points[i];
      if (Math.abs(p2.cx - p1.cx) < 1 && Math.abs(p2.cy - p1.cy) < 1) continue; // no movement
      const ang = Math.atan2(p2.cy - p1.cy, p2.cx - p1.cx);
      // Place arrowhead at midpoint so it doesn't overlap the robot dot
      const mx = (p1.cx + p2.cx) / 2, my = (p1.cy + p2.cy) / 2;
      const aLen = 8, aWid = 0.42;
      ctx.beginPath();
      ctx.moveTo(mx, my);
      ctx.lineTo(mx - aLen * Math.cos(ang - aWid), my - aLen * Math.sin(ang - aWid));
      ctx.lineTo(mx - aLen * Math.cos(ang + aWid), my - aLen * Math.sin(ang + aWid));
      ctx.closePath();
      ctx.fill();
    }

    // Filled dot at the current (last) centroid — slightly larger
    const last = points[points.length - 1];
    ctx.globalAlpha = 1.0;
    ctx.fillStyle = SWARM_PATH_COLOR;
    ctx.beginPath();
    ctx.arc(last.cx, last.cy, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.35;
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(last.cx, last.cy, 5, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }

  // Transition animation: robots fade at midpoint; current goal box shown throughout.
  // After animation ends, render() draws pendingGoalBox (the next goal).
  const ANIM_DURATION = 520;
  function animateStep(from, to, goalIndex, currentGoalBox) {
    const canvas = document.getElementById('movement-grid-canvas');
    if (!canvas) { render(); return; }
    ctx_anim = canvas.getContext('2d');
    animating = true;
    updateRotateButton();
    skipAnim = false;
    const start = performance.now();

    function frame(now) {
      const t = skipAnim ? 1 : Math.min((now - start) / ANIM_DURATION, 1);
      drawGrid(ctx_anim);
      drawBoundary(ctx_anim);
      drawObstacles(ctx_anim);

      // Trail: all previous at fixed alpha, newest fades in with t
      if (trailMode && trajectories.length > 0) drawTrajectories(ctx_anim, t);
      if (ghostMode && trajectories.length > 0) drawGhost(ctx_anim);

      // Show the current step's real goal boundary throughout the animation
      const showBox = document.getElementById('show-goal-box')?.checked !== false;
      if (showBox && currentGoalBox) drawGoalBoundaryBox(ctx_anim, currentGoalBox, 1);

      // Main robots: fade 1→0.5, switch, fade 0.5→1
      if (t < 0.40) {
        drawListFX(from, 1 - (t / 0.40) * 0.5);
      } else if (t < 0.60) {
        drawListFX(to, 0.5);
      } else {
        drawListFX(to, 0.5 + ((t - 0.60) / 0.40) * 0.5);
      }

      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        animating = false;
        skipAnim = false;
        render(); // render() will draw pendingGoalBox (next goal)
      }
    }
    requestAnimationFrame(frame);
  }

  // --- Check if grid has initial configurations defined ---
  function hasGridInits() {
    return !!(currentGridObj && currentGridObj.initial_configurations && currentGridObj.initial_configurations.length > 0);
  }

  function goalWallCount(config) {
    if (Array.isArray(config?.walls)) {
      const vertical = config.walls.some(wall => wall.type === 'vertical');
      const horizontal = config.walls.some(wall => wall.type === 'horizontal');
      return Number(vertical) + Number(horizontal);
    }
    return Number(config?.wall?.[0] != null) + Number(config?.wall?.[1] != null);
  }

  // --- Initial positions may only be extracted from goals with a corner ---
  function goalHasCornerWalls(config) {
    return goalWallCount(config) === 2;
  }

  // --- Place goal on grid (anchored to wall) when no initial config is set ---
  function placeGoal(configIndex) {
    const configs = window.activeSimulationConfigs;
    if (!configs || !configs[configIndex]) return;
    const config = configs[configIndex];
    if (!goalHasCornerWalls(config)) {
      robots = [];
      return;
    }
    let wallX = null, wallY = null;

    if (config.walls) {
      config.walls.forEach(wall => {
        if (wall.type === "vertical") wallX = wall.x1;
        if (wall.type === "horizontal") wallY = wall.y1;
      });
    } else if (Array.isArray(config.wall)) {
      wallX = config.wall[0];
      wallY = config.wall[1];
    }

    // Rotate both the corner direction and each robot's offset from the goal's walls.
    const [sideX, sideY] = rotatePoint(wallX <= 0 ? -1 : 1, wallY <= 0 ? -1 : 1, cornerRotation);
    const anchorX = sideX < 0 ? boundary.xmin : boundary.xmax;
    const anchorY = sideY < 0 ? boundary.ymin : boundary.ymax;
    const firstGrid = config.grids?.[0] || config.initial_positions || [];

    robots = firstGrid.map(([color, x, y]) => {
      const [dx, dy] = rotatePoint(x - wallX, y - wallY, cornerRotation);
      return [color, Math.round(anchorX + dx), Math.round(anchorY + dy)];
    });
  }

  // A goal is usable on this grid when no robot starts on an obstacle and the goal really matches.
  function goalUsable() {
    if (robots.some(([, x, y]) => obstacles.some(([, ox, oy]) => ox === x && oy === y))) return false;
    const r = tryNextStep();
    return !!(r && !r.duplicate && !r.blocked);
  }

  // Load a goal's initial robot positions onto the master grid
  function loadGoal(configIndex, autoPick = false, rotation = 0) {
    if (playing) stopPlay();
    cornerRotation = rotation;
    const configs = window.activeSimulationConfigs;
    if (!configs || !configs[configIndex]) {
      robots = [];
      render();
      return;
    }
    const info = document.getElementById('next-step-info');

    placeGoal(configIndex);

    // An obstacle (on a robot or inside its view) can make this goal inapplicable: try the next goals.
    if (obstacles.length > 0 && !goalUsable() && !autoPick) {
      const onObs = robots.find(([, x, y]) => obstacles.some(([, ox, oy]) => ox === x && oy === y));
      const reason = onObs
        ? `a robot starts on an obstacle at (${onObs[1]},${onObs[2]})`
        : 'the obstacles the robots can see do not match this goal';
      if (info) {
        info.textContent = `⚠ Goal ${configIndex + 1} is not correct on this grid: ${reason}. Pick another goal.`;
        info.style.color = '#b71c1c';
      }
    } else if (obstacles.length > 0 && autoPick && !goalUsable()) {
      let found = -1;
      for (let k = 1; k < configs.length && found < 0; k++) {
        const j = (configIndex + k) % configs.length;
        if (!goalHasCornerWalls(configs[j])) continue;
        placeGoal(j);
        if (goalUsable()) found = j;
      }
      if (found >= 0) {
        const sel = document.getElementById('goal-select');
        if (sel) sel.value = String(found);
        if (info) {
          info.textContent = `ℹ Goal ${configIndex + 1} does not fit the obstacles of this grid → Goal ${found + 1} loaded`;
          info.style.color = '#7b4f00';
        }
      } else {
        placeGoal(configIndex);
        if (info) {
          info.textContent = `⚠ No goal fits the obstacles of this grid (Goal ${configIndex + 1} loaded as is)`;
          info.style.color = '#b71c1c';
        }
      }
    } else if (info) {
      info.textContent = `Goal ${configIndex + 1} loaded: ${fmtRobots(robots)}`;
      info.style.color = '#15803d';
    }

    pendingGoalBox = null;
    history = [];
    trajectories = [];
    automatonCache = null;
    activeGoalIdx = -1;
    render();
  }

  // --- Load initial robot configuration from grid ---
  function loadInitialConfig(configIndex) {
    if (playing) stopPlay();
    const configs = (currentGridObj && currentGridObj.initial_configurations) ? currentGridObj.initial_configurations : [];
    if (!configs || !configs[configIndex]) {
      robots = [];
      render();
      return;
    }
    const conf = configs[configIndex];
    robots = conf.map(([c, x, y]) => [c, x, y]);
    cornerRotation = 0;

    const info = document.getElementById('next-step-info');
    if (info) {
      const onObs = robots.find(([, x, y]) => obstacles.some(([, ox, oy]) => ox === x && oy === y));
      if (onObs) {
        info.textContent = `⚠ Robot starts on obstacle at (${onObs[1]},${onObs[2]})`;
        info.style.color = '#b71c1c';
      } else {
        info.textContent = `Config ${configIndex + 1} loaded: ${fmtRobots(robots)}`;
        info.style.color = '#15803d';
      }
    }

    pendingGoalBox = null;
    history = [];
    trajectories = [];
    automatonCache = null;
    activeGoalIdx = -1;
    render();
  }

  // Loads either grid config or goal depending on whether grid has initial configs
  function loadCurrentSelection(configIndex, autoPick = false) {
    if (hasGridInits()) {
      loadInitialConfig(configIndex);
    } else {
      loadGoal(configIndex, autoPick);
    }
  }

  // --- Rotation helpers (matches Rust rotate_point / rotate_walls) ---
  function rotatePoint(x, y, angle) {
    switch (angle) {
      case 0: return [x, y];
      case 90: return [y, -x];
      case 180: return [-x, -y];
      case 270: return [-y, x];
      default: return [x, y];
    }
  }

  function rotateWalls(xWall, yWall, angle) {
    switch (angle) {
      case 0: return [xWall, yWall];
      case 90: return [yWall, xWall !== null ? -xWall : null];
      case 180: return [xWall !== null ? -xWall : null, yWall !== null ? -yWall : null];
      case 270: return [yWall !== null ? -yWall : null, xWall];
      default: return [xWall, yWall];
    }
  }

  // Check if every robot in goalPositions has one match in currentPositions (color + coords).
  function matchPositions(currentPositions, goalPositions) {
    const used = new Set();
    for (const [gc, gx, gy] of goalPositions) {
      const idx = currentPositions.findIndex(([cc, cx, cy], i) =>
        !used.has(i) && cc === gc && samePosition(cx, cy, gx, gy)
      );
      if (idx < 0) return false;
      used.add(idx);
    }
    return true;
  }

  // --- Compute effective walls from boundary proximity ---
  // A boundary edge becomes a wall when any robot is within `vis` of it.
  function computeEffectiveWall(vis) {
    let xWall = null, yWall = null;
    for (const [, x, y] of robots) {
      if (physicalEdges()[1] && xWall === null && boundary.xmax - x <= vis && boundary.xmax - x >= 0) xWall = boundary.xmax;
      if (physicalEdges()[0] && xWall === null && x - boundary.xmin <= vis && x - boundary.xmin >= 0) xWall = boundary.xmin;
      if (physicalEdges()[3] && yWall === null && boundary.ymax - y <= vis && boundary.ymax - y >= 0) yWall = boundary.ymax;
      if (physicalEdges()[2] && yWall === null && y - boundary.ymin <= vis && y - boundary.ymin >= 0) yWall = boundary.ymin;
    }
    return { x: xWall, y: yWall };
  }

  // --- Helper: format a robot list for logging ---
  function fmtRobots(rs) {
    return rs.map(([c, x, y]) => `${c}(${x},${y})`).join(' ');
  }

  // Obstacles seen by at least one robot: within Manhattan distance `vis`
  // and not hidden behind an opaque obstacle (O or W) on the line of sight.
  function visibleObstacles(vis, observers = robots) {
    const opaque = new Set(obstacles.filter(([c]) => OPAQUE_CHARS.has(c)).map(([, x, y]) => `${x},${y}`));
    const hidden = (rx, ry, ox, oy) => {
      const [dx, dy] = relativePosition(ox, oy, rx, ry);
      const steps = Math.max(Math.abs(dx), Math.abs(dy));
      for (let i = 1; i < steps; i++) {
        const [px, py] = wrapPosition(rx + Math.round(dx * i / steps), ry + Math.round(dy * i / steps));
        if (opaque.has(`${px},${py}`)) return true;
      }
      return false;
    };
    return obstacles.filter(([, ox, oy]) =>
      observers.some(([, rx, ry]) =>
        relativePosition(ox, oy, rx, ry).reduce((sum, d) => sum + Math.abs(d), 0) <= vis && !hidden(rx, ry, ox, oy)));
  }

  // Ignore robots outside the visibility range of every other robot.
  function robotsWithNeighbors(positions, visibility) {
    return positions.filter(([, x, y], index) =>
      positions.some(([, otherX, otherY], otherIndex) =>
        index !== otherIndex && relativePosition(x, y, otherX, otherY).reduce((sum, d) => sum + Math.abs(d), 0) <= visibility));
  }

  // Try every goal/rotation/reference combination.
  // Returns { robots, goalIndex, rotation } on success, or null.
  function tryNextStep() {
    const goals = window.activeSimulationConfigs;
    if (!goals || goals.length === 0 || robots.length === 0) {
      console.warn('[Next] No goals loaded or no robots on grid.');
      return null;
    }

    const visRange = parseInt(document.getElementById('visibility_range')?.value) || (typeof defaultVisibility !== 'undefined' ? defaultVisibility : 1);
    const matchingRobots = robotsWithNeighbors(robots, visRange);
    if (matchingRobots.length === 0) return null;
    const seenObstacles = visibleObstacles(visRange, matchingRobots);

    console.group(
      `[Next] robots: ${fmtRobots(robots)} | boundary x:[${boundary.xmin}..${boundary.xmax}] y:[${boundary.ymin}..${boundary.ymax}]`
    );

    // --- Helper: compute wall score for a goal (number of axes it constrains). ---
    function goalWallScore(config) {
      let x = null, y = null;
      if (config.walls) {
        config.walls.forEach(w => {
          if (w.type === 'vertical') x = w.x1;
          if (w.type === 'horizontal') y = w.y1;
        });
      }
      return (x !== null ? 1 : 0) + (y !== null ? 1 : 0);
    }

    // Sort goals descending by wall count (2 → 1 → 0) while preserving original indices.
    const sorted = goals
      .map((cfg, idx) => ({ cfg, idx, score: goalWallScore(cfg) }))
      .sort((a, b) => b.score - a.score);

    // Iterate wall-score levels in order. At each level collect ALL matches.
    // The first level that yields ANY match is decisive:
    //   - exactly 1 match → apply it
    //   - 2+ matches at the same level → duplicate-entry error, stop
    let currentScore = -1;
    let levelMatches = [];

    for (const { cfg: config, idx: gi, score: wallScore } of sorted) {
      // When we drop to a lower wall level and already have matches, stop scanning.
      if (levelMatches.length > 0 && wallScore < currentScore) break;
      currentScore = wallScore;

      const startAll = config.grids[0] || [];
      const endAll = config.grids[config.grids.length - 1] || [];
      const startPos = startAll.filter(([c]) => !OBSTACLE_CHARS.has(c));
      const endPos = endAll.filter(([c]) => !OBSTACLE_CHARS.has(c));
      const goalObs = startAll.filter(([c]) => OBSTACLE_CHARS.has(c));
      if (startPos.length === 0 || endPos.length === 0) continue;
      if (startPos.length !== matchingRobots.length) continue;

      let goalXWall = null, goalYWall = null;
      if (config.walls) {
        config.walls.forEach(wall => {
          if (wall.type === 'vertical') goalXWall = wall.x1;
          if (wall.type === 'horizontal') goalYWall = wall.y1;
        });
      }

      // Deduplicate across refIdx: same (goalIndex, rotation) pair counts once.
      const seenForGoal = new Set();

      for (let refIdx = 0; refIdx < matchingRobots.length; refIdx++) {
        const [, refX, refY] = matchingRobots[refIdx];
        const adjCurrent = matchingRobots.map(([c, x, y]) => [c, ...relativePosition(x, y, refX, refY)]);
        const adjSeenObs = seenObstacles.map(([c, x, y]) => [c, ...relativePosition(x, y, refX, refY)]);

        for (let ruleRefIdx = 0; ruleRefIdx < startPos.length; ruleRefIdx++) {
          const [, ruleRefX, ruleRefY] = startPos[ruleRefIdx];
          const adjStart = startPos.map(([c, x, y]) => [c, x - ruleRefX, y - ruleRefY]);
          const adjEnd = endPos.map(([c, x, y]) => [c, x - ruleRefX, y - ruleRefY]);
          const adjGoalObs = goalObs.map(([c, x, y]) => [c, x - ruleRefX, y - ruleRefY]);
          const gXWallAdj = goalXWall !== null ? goalXWall - ruleRefX : null;
          const gYWallAdj = goalYWall !== null ? goalYWall - ruleRefY : null;

          for (const angle of [0, 90, 180, 270]) {
            const rotStart = adjStart.map(([c, x, y]) => { const [rx, ry] = rotatePoint(x, y, angle); return [c, rx, ry]; });
            const rotEnd = adjEnd.map(([c, x, y]) => { const [rx, ry] = rotatePoint(x, y, angle); return [c, rx, ry]; });
            const rotGoalObs = adjGoalObs.map(([c, x, y]) => { const [rx, ry] = rotatePoint(x, y, angle); return [c, rx, ry]; });
            const [rotGoalXWall, rotGoalYWall] = rotateWalls(gXWallAdj, gYWallAdj, angle);

            // Wall check: if the goal requires a wall, its absolute position on the
            // master grid (refX + relative wall) must coincide with a boundary edge.
            // If the goal does NOT require a wall, ensure NO robot sees a wall on that axis.
            const vis = parseInt(document.getElementById('visibility_range')?.value) || (typeof defaultVisibility !== 'undefined' ? defaultVisibility : 1);

            const xWallOk = wallMatches('x', rotGoalXWall === null ? null : refX + rotGoalXWall, matchingRobots, vis);
            const yWallOk = wallMatches('y', rotGoalYWall === null ? null : refY + rotGoalYWall, matchingRobots, vis);
            if (!xWallOk || !yWallOk) continue;

            const posMatch = matchPositions(adjCurrent, rotStart);
            console.log(
              `  Goal${gi + 1} ruleRef=${ruleRefIdx} ${angle}° wallScore=${wallScore}` +
              ` walls:${xWallOk && yWallOk ? '✓' : '✗'}` +
              ` | cur=[${fmtRobots(adjCurrent)}] vs goal=[${fmtRobots(rotStart)}]` +
              ` | pos:${posMatch ? '✓ MATCH' : '✗'}`
            );
            if (!posMatch) continue;

            // The obstacles the robots can see must be exactly the ones the goal lists.
            if (adjSeenObs.length !== rotGoalObs.length || !matchPositions(adjSeenObs, rotGoalObs)) continue;

            const dedupKey = `${gi}-${angle}`;
            if (seenForGoal.has(dedupKey)) continue;
            seenForGoal.add(dedupKey);

            const newRobots = robots.map(([c, x, y]) => {
              const [adjX, adjY] = relativePosition(x, y, refX, refY);
              const si = rotStart.findIndex(([sc, sx, sy]) => sc === c && samePosition(sx, sy, adjX, adjY));
              if (si >= 0) {
                return [rotEnd[si][0], ...wrapPosition(refX + rotEnd[si][1], refY + rotEnd[si][2])];
              }
              return [c, x, y];
            });

            const goalBounds = config.boundaries || { xmin: -2, xmax: 2, ymin: -2, ymax: 2 };
            const goalBoxCorners = [
              [goalBounds.xmin, goalBounds.ymin],
              [goalBounds.xmax, goalBounds.ymin],
              [goalBounds.xmax, goalBounds.ymax],
              [goalBounds.xmin, goalBounds.ymax],
            ].map(([bx, by]) => {
              const [rx, ry] = rotatePoint(bx - ruleRefX, by - ruleRefY, angle);
              return [rx + refX, ry + refY];
            });

            levelMatches.push({
              robots: newRobots, goalIndex: gi, rotation: angle, wallScore,
              goalBox: { corners: goalBoxCorners, goalIndex: gi },
            });
          }
        }
      }
    }

    if (levelMatches.length === 0) {
      console.log('  ✗ No matching goal found.');
      console.groupEnd();
      return null;
    }

    // Deduplicate levelMatches by goalIndex (multiple refIdx can yield the same goal).
    const byGoal = new Map();
    for (const m of levelMatches) {
      if (!byGoal.has(m.goalIndex)) byGoal.set(m.goalIndex, m);
    }
    const uniqueMatches = [...byGoal.values()];

    if (uniqueMatches.length > 1) {
      // True tie at the same wall level → duplicate entry definition error.
      const tieLabels = uniqueMatches.map(m => `G${m.goalIndex + 1}`).join(', ');
      console.warn(`  ✗ Duplicate entry: [${tieLabels}] match at wallScore=${currentScore} — ambiguous.`);
      console.groupEnd();
      return { duplicate: true, tieLabels };
    }

    const best = uniqueMatches[0];
    const outsideWall = best.robots.find(([, x, y]) => crossesWall(x, y));
    if (outsideWall) {
      console.groupEnd();
      return { blocked: true, reason: 'wall', goalIndex: best.goalIndex, x: outsideWall[1], y: outsideWall[2] };
    }
    const occupiedCells = new Set();
    for (const [, x, y] of best.robots) {
      const cell = `${x},${y}`;
      if (occupiedCells.has(cell)) {
        console.warn(`  ✗ Goal${best.goalIndex + 1} would collide with another robot at (${x},${y}).`);
        console.groupEnd();
        return { blocked: true, reason: 'robot', goalIndex: best.goalIndex, x, y };
      }
      occupiedCells.add(cell);
    }
    const onObstacle = best.robots.find(([, x, y]) => obstacles.some(([, ox, oy]) => ox === x && oy === y));
    if (onObstacle) {
      console.warn(`  ✗ Goal${best.goalIndex + 1} would move a robot onto an obstacle at (${onObstacle[1]},${onObstacle[2]}).`);
      console.groupEnd();
      return { blocked: true, goalIndex: best.goalIndex, x: onObstacle[1], y: onObstacle[2] };
    }
    console.log(`  ✓ APPLY Goal${best.goalIndex + 1} rot=${best.rotation}° wallScore=${best.wallScore} | ${fmtRobots(robots)} → ${fmtRobots(best.robots)}`);
    console.groupEnd();
    return { ...best, alts: 0 };
  }

  // Highlight the goal frame in the simulator column.
  function highlightGoalFrame(goalIndex) {
    const frames = document.querySelectorAll('#simulator-column .simulation-frame');
    const frame = frames[goalIndex];
    if (!frame) return;
    // Scroll the frame into view inside the simulator column
    frame.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    // Strip any previous flash, force reflow, re-add
    frame.classList.remove('goal-flash');
    void frame.offsetWidth; // reflow
    frame.classList.add('goal-flash');
    setTimeout(() => frame.classList.remove('goal-flash'), 1200);
  }

  // Perform one step: find a matching goal and update robots.
  function nextStep() {
    const btn = document.getElementById('next-step-btn');
    const info = document.getElementById('next-step-info');

    if (animating) {
      skipAnim = true;
      requestAnimationFrame(() => nextStep());
      return;
    }

    const result = tryNextStep();

    if (result && result.blocked) {
      if (playing) stopPlay();
      if (info) {
        const reason = result.reason === 'wall' ? 'cross a solid wall' : result.reason === 'robot' ? 'collide with another robot' : 'move onto an obstacle';
        info.textContent = `⛔ Goal ${result.goalIndex + 1} blocked: a robot would ${reason} at (${result.x},${result.y})`;
        info.style.color = '#b71c1c';
      }
    } else if (result && result.duplicate) {
      if (playing) stopPlay();
      if (info) {
        info.textContent = `⚠ Duplicate entry: ${result.tieLabels} match equally — fix goal definitions`;
        info.style.color = '#b71c1c';
      }
      if (btn) {
        btn.style.background = 'linear-gradient(145deg,#fff3cd,#ffe082)';
        btn.style.color = '#7b4f00';
        setTimeout(() => { btn.style.background = 'linear-gradient(145deg,#e3f2fd,#bbdefb)'; btn.style.color = '#1565c0'; }, 600);
      }
    } else if (result) {
      const from = robots.map(r => [...r]);
      if (history.length >= HISTORY_MAX) history.shift();
      history.push(from);
      const segments = from.map((r, i) => ({ color: r[0], fx: r[1], fy: r[2], tx: result.robots[i][1], ty: result.robots[i][2] }));
      trajectories.push({ goalIndex: result.goalIndex, segments });
      automatonCache = null;
      robots = result.robots;
      activeGoalIdx = result.goalIndex;
      const peek = tryNextStep();
      const showBox = document.getElementById('show-goal-box')?.checked !== false;
      pendingGoalBox = (showBox && peek && !peek.duplicate && !peek.blocked) ? { corners: peek.goalBox.corners, goalIndex: peek.goalIndex } : null;
      animateStep(from, result.robots, result.goalIndex, result.goalBox);
      highlightGoalFrame(result.goalIndex);
      if (info) {
        info.textContent = `✓ Goal ${result.goalIndex + 1} | rot ${result.rotation}° | ${fmtRobots(result.robots)}`;
        info.style.color = '#1b5e20';
      }
      if (btn) {
        const orig = btn.style.background;
        btn.style.background = 'linear-gradient(145deg,#c8e6c9,#a5d6a7)';
        btn.style.color = '#1b5e20';
        setTimeout(() => { btn.style.background = orig; btn.style.color = '#1565c0'; }, 400);
      }
    } else {
      // No match — stop auto-play
      if (playing) stopPlay();
      if (info) {
        info.textContent = '✗ No matching goal found';
        info.style.color = '#b71c1c';
      }
      if (btn) {
        btn.style.background = 'linear-gradient(145deg,#ffcdd2,#ef9a9a)';
        btn.style.color = '#b71c1c';
        setTimeout(() => {
          btn.style.background = 'linear-gradient(145deg,#e3f2fd,#bbdefb)';
          btn.style.color = '#1565c0';
        }, 500);
      }
    }
  }

  // Step back to the previous robot snapshot.
  function prevStep() {
    if (animating) { skipAnim = true; requestAnimationFrame(() => prevStep()); return; }
    if (history.length === 0) return;
    const prev = history.pop();
    const from = robots.map(r => [...r]);
    robots = prev;
    trajectories.pop(); // undo last trail segment
    automatonCache = null; // rebuild automaton trace on next draw
    activeGoalIdx = -1;
    pendingGoalBox = null;
    // Animate backwards (swap from/to) — reuse same function
    animateStep(from, robots, -1, null);
    const info = document.getElementById('next-step-info');
    if (info) { info.textContent = '↩ Step back'; info.style.color = '#555'; }
  }

  // Auto-play: call nextStep on an interval.
  function getPlayInterval() {
    return parseInt(document.getElementById('play-speed-select')?.value) || 720;
  }
  function startPlay() {
    if (playing) return;
    playing = true;
    updatePlayBtn();
    nextStep();
    playTimer = setInterval(() => {
      if (!playing) return;
      nextStep();
    }, getPlayInterval());
  }
  function stopPlay() {
    playing = false;
    clearInterval(playTimer);
    playTimer = null;
    updatePlayBtn();
  }
  function togglePlay() { playing ? stopPlay() : startPlay(); }

  // Reset to the initial state of the selected goal.
  function resetStep() {
    if (playing) stopPlay();
    if (animating) { skipAnim = true; }
    // Goal deletion or reordering can invalidate the old numeric selection.
    // Rebuild it and select an eligible corner goal (or grid initial config).
    populateConfigSelect();
    const info = document.getElementById('next-step-info');
    if (info && robots.length > 0) { info.textContent = '↺ Reset'; info.style.color = '#555'; }
    else if (info) { info.textContent = 'No corner goals available for initial positions.'; info.style.color = '#b71c1c'; }
  }
  function updatePlayBtn() {
    updateRotateButton();
    const btn = document.getElementById('play-pause-btn');
    if (!btn) return;
    btn.textContent = playing ? '⏸' : '▶';
    btn.title = playing ? 'Pause (Space)' : 'Play (Space)';
  }

  // --- Boundary apply ---
  function applyBoundaries(reloadSelection = true) {
    const parseCoord = (id, fallback) => {
      const v = parseInt(document.getElementById(id)?.value, 10);
      return isNaN(v) ? fallback : v;
    };
    const xmin = Math.max(-6, Math.min(0, parseCoord("boundary-xmin", -6)));
    const xmax = Math.max(0, Math.min(6, parseCoord("boundary-xmax", 6)));
    const ymin = Math.max(-6, Math.min(0, parseCoord("boundary-ymin", -6)));
    const ymax = Math.max(0, Math.min(6, parseCoord("boundary-ymax", 6)));
    boundary = { xmin, xmax, ymin, ymax };

    if (reloadSelection) {
      const sel = document.getElementById("goal-select");
      const idx = sel ? parseInt(sel.value) : NaN;
      if (!isNaN(idx)) {
        if (hasGridInits()) loadInitialConfig(idx);
        else loadGoal(idx, false, cornerRotation);
      } else {
        render();
      }
    }
  }

  // --- Grid-size helpers ---
  function colsToBounds(n) {
    const half = Math.floor(n / 2);
    return n % 2 === 1
      ? { min: -half, max: half }   // odd: symmetric
      : { min: -half, max: half - 1 };  // even: one extra on negative side
  }

  function computeGridSizes() {
    // Read directly from the grids_to_test textarea if it exists on the page
    try {
      const gridsInput = document.getElementById("grids_to_test");
      if (gridsInput && gridsInput.value.trim()) {
        const grids = JSON.parse(gridsInput.value.trim());
        let parsedGrids = grids;
        if (Array.isArray(grids) && grids.length === 2 && typeof grids[0] === 'number') {
          parsedGrids = [grids];
        }

        if (Array.isArray(parsedGrids) && parsedGrids.length > 0) {
          return parsedGrids.map((entry) => {
            // New format: size = [-x, +x, -y, +y] with the walls included
            if (entry && !Array.isArray(entry) && Array.isArray(entry.size)) {
              // Infinity sentinels belong to serialized configuration; the preview
              // uses the same −6 / 6 display window as the first-page editor.
              const [xmin, xmax, ymin, ymax] = entry.size.map((coordinate) =>
                coordinate === -32768 ? -6 : coordinate === 32767 ? 6 : coordinate);
              const cols = xmax - xmin + 1;
              const rows = ymax - ymin + 1;
              return {
                displayCols: cols, displayRows: rows,
                cols, rows, xmin, xmax, ymin, ymax,
                obstacles: entry.obstacles || [],
                initial_configurations: entry.initial_configurations || entry.initial_positions || [],
              };
            }
            const [cols, rows] = entry;
            const finalCols = cols + 2;
            const finalRows = rows + 2;
            const xb = colsToBounds(finalCols);
            const yb = colsToBounds(finalRows);
            return {
              displayCols: cols, displayRows: rows,
              cols: finalCols, rows: finalRows,
              xmin: xb.min, xmax: xb.max, ymin: yb.min, ymax: yb.max,
              obstacles: [],
              initial_configurations: [],
            };
          });
        }
      }
    } catch (e) {
      console.warn("Failed to parse grids_to_test for master grid, falling back to dynamic sizing", e);
    }

    // Fallback dynamic sizing
    const vis = parseInt(document.getElementById('visibility_range')?.value) ||
      parseInt(document.getElementById('visibility-display')?.textContent) ||
      (typeof defaultVisibility !== 'undefined' ? defaultVisibility : 1);
    const nRobots = typeof defaultNumRobots !== 'undefined' ? defaultNumRobots : 3;
    const B = vis * (nRobots + 1) + 3;
    return [
      [B, B], [B, B + 1], [B, B + 2],
      [B + 1, B], [B + 1, B + 1], [B + 1, B + 2],
      [B + 2, B], [B + 2, B + 1],
    ].map(([cols, rows]) => {
      const xb = colsToBounds(cols);
      const yb = colsToBounds(rows);
      return { cols, rows, xmin: xb.min, xmax: xb.max, ymin: yb.min, ymax: yb.max, obstacles: [], initial_configurations: [] };
    });
  }

  function applyGridSize(size) {
    currentGridObj = size;
    obstacles = (size.obstacles || []).map((o) => o.slice());
    document.getElementById('boundary-xmin').value = size.xmin;
    document.getElementById('boundary-xmax').value = size.xmax;
    document.getElementById('boundary-ymin').value = size.ymin;
    document.getElementById('boundary-ymax').value = size.ymax;
    applyBoundaries(false);
    populateConfigSelect();
  }

  function populateGridSizeSelect() {
    const sel = document.getElementById('grid-size-select');
    if (!sel) return;
    const sizes = computeGridSizes();
    const prevVal = sel.value;
    sel.innerHTML = '';
    sizes.forEach((s, i) => {
      const opt = document.createElement('option');
      opt.value = i;
      opt.textContent = `Grid ${i + 1}  [${s.xmin}→${s.xmax}, ${s.ymin}→${s.ymax}]`;
      sel.appendChild(opt);
    });
    // Separator
    const sep = document.createElement('option');
    sep.disabled = true;
    sep.textContent = '──────────────────';
    sel.appendChild(sep);
    // Manual preset: -6→6, -6→6
    const preset = document.createElement('option');
    preset.value = 'preset-6';
    preset.textContent = '11×11  [-6→6] [-6→6]';
    sel.appendChild(preset);
    // Restore previous selection if valid, otherwise default to last computed size
    const restored = parseInt(prevVal);
    if (!isNaN(restored) && restored < sizes.length) {
      sel.value = restored;
      applyGridSize(sizes[restored]);
    } else if (prevVal === 'preset-6') {
      sel.value = 'preset-6';
      // don't re-apply, boundaries already set
    } else {
      sel.value = sizes.length - 1;
      applyGridSize(sizes[sizes.length - 1]);
    }
  }

  function rotateCurrentRobots() {
    if (!canRotateStart()) return;
    const index = parseInt(document.getElementById('goal-select')?.value, 10);
    if (!goalHasCornerWalls(window.activeSimulationConfigs?.[index])) return;
    loadGoal(index, false, (cornerRotation + 90) % 360);
  }

  // --- Config select populate ---
  function populateConfigSelect() {
    const sel = document.getElementById("goal-select");
    if (!sel) return;
    const prevVal = sel.value;
    const inits = (currentGridObj && currentGridObj.initial_configurations) ? currentGridObj.initial_configurations : [];
    const hasInits = inits && inits.length > 0;

    const lbl = sel.previousElementSibling;
    if (lbl && lbl.classList.contains("mgc-label")) {
      lbl.textContent = hasInits ? "Init Config" : "Goal";
    }

    if (hasInits) {
      sel.innerHTML = '<option value="">-- Select Config --</option>';
      inits.forEach((cfg, i) => {
        const opt = document.createElement("option");
        opt.value = i;
        const fmt = cfg.map(([c, x, y]) => `${c}(${x},${y})`).join(" ");
        opt.textContent = `Config ${i + 1}: ${fmt}`;
        sel.appendChild(opt);
      });
      const parsedPrev = parseInt(prevVal);
      if (prevVal !== "" && !isNaN(parsedPrev) && parsedPrev >= 0 && parsedPrev < inits.length) {
        sel.value = String(parsedPrev);
        loadInitialConfig(parsedPrev);
      } else {
        sel.value = '0';
        loadInitialConfig(0);
      }
    } else {
      const allGoals = window.activeSimulationConfigs || [];
      // Only use corner goals (both a vertical and a horizontal wall) for initial positions.
      const validGoals = [];
      allGoals.forEach((g, originalIdx) => {
        if (goalHasCornerWalls(g)) {
          validGoals.push({ goal: g, index: originalIdx });
        }
      });

      if (validGoals.length > 0) {
        sel.innerHTML = '<option value="">-- Select a Goal --</option>';
        validGoals.forEach((entry) => {
          const opt = document.createElement("option");
          opt.value = entry.index;
          opt.textContent = `Goal ${entry.index + 1}`;
          sel.appendChild(opt);
        });
        const parsedPrev = parseInt(prevVal);
        const prevValid = validGoals.some(e => e.index === parsedPrev);
        if (prevVal !== "" && !isNaN(parsedPrev) && prevValid) {
          sel.value = String(parsedPrev);
          loadGoal(parsedPrev, false);
        } else if (sel.options.length > 1) {
          sel.value = String(validGoals[0].index);
          loadGoal(validGoals[0].index, true);
        }
      } else {
        sel.innerHTML = '';
        const opt = document.createElement("option");
        opt.value = "";
        opt.textContent = "No corner goals found";
        sel.appendChild(opt);
        robots = [];
        render();
      }
    }
    automatonCache = null; // rebuild on next draw
  }

  function populateGoalSelect() {
    populateConfigSelect();
  }

  // --- Automaton diagram ---

  // Build the automaton from the *actual execution trace* (trajectories).
  // Each unique consecutive pair gi→gj found in the trace becomes an edge.
  // The diagram therefore grows step by step as the simulation runs.
  function buildAutomaton() {
    if (trajectories.length === 0) return [];
    const path = trajectories.map(t => t.goalIndex);
    const seen = new Set();
    const out = [];
    for (let i = 0; i < path.length - 1; i++) {
      const key = `${path[i]}-${path[i + 1]}`;
      if (!seen.has(key)) {
        seen.add(key);
        out.push({ from: path[i], to: path[i + 1] });
      }
    }
    // Self-loops are handled by the key above (same gi→gi)
    return out;
  }

  function _arrowHead(ctx, x, y, angle, size, color) {
    const spread = 0.38;
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - size * Math.cos(angle - spread), y - size * Math.sin(angle - spread));
    ctx.lineTo(x - size * Math.cos(angle + spread), y - size * Math.sin(angle + spread));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function nodeEdgeDistance(wallCount, radius, ux, uy) {
    if (wallCount === 1) return radius / (Math.abs(ux) + Math.abs(uy));
    if (wallCount === 2) return radius / Math.max(Math.abs(ux), Math.abs(uy));
    return radius;
  }

  function _curvedArrow(ctx, from, to, nodeR, bend, color, lw) {
    const { x: x1, y: y1 } = from;
    const { x: x2, y: y2 } = to;
    const dx = x2 - x1, dy = y2 - y1;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 1) return;
    const ux = dx / dist, uy = dy / dist;
    const px = -uy, py = ux;                    // perpendicular (left)
    const startR = nodeEdgeDistance(from.wallCount, nodeR, ux, uy);
    const endR = nodeEdgeDistance(to.wallCount, nodeR, ux, uy);
    const sx = x1 + ux * startR, sy = y1 + uy * startR;
    const ex = x2 - ux * endR, ey = y2 - uy * endR;
    const mx = (sx + ex) / 2 + px * bend, my = (sy + ey) / 2 + py * bend; // control point
    ctx.save();
    ctx.strokeStyle = color; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(mx, my, ex, ey); ctx.stroke();
    // arrowhead angle = tangent at endpoint of quadratic curve at t=1: 2*(p2-p1)
    const tgx = ex - mx, tgy = ey - my;
    _arrowHead(ctx, ex, ey, Math.atan2(tgy, tgx), 8, color);
    ctx.restore();
  }

  function drawAutomaton() {
    const canvas = document.getElementById('automaton-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const goals = window.activeSimulationConfigs;
    if (!goals || goals.length === 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#999'; ctx.font = '11px Arial';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('No goals loaded', canvas.width / 2, canvas.height / 2);
      return;
    }

    if (!automatonCache) automatonCache = buildAutomaton();
    const transitions = automatonCache;
    const N = goals.length;

    // Auto-resize canvas to a square that comfortably fits all nodes in a circle
    const size = N <= 2 ? 160 : N <= 4 ? 220 : N <= 8 ? 280 : 320;
    if (canvas.width !== size || canvas.height !== size) {
      canvas.width = size;
      canvas.height = size;
    }
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Node radius based on N
    const R = Math.min(18, Math.max(10, Math.floor(100 / N)));
    const pad = R + 10;
    const circleR = Math.min(W, H) / 2 - pad;

    // Place nodes evenly on a circle, starting from the top (-π/2)
    const nodes = goals.map((goal, i) => {
      const wallCount = goalWallCount(goal);
      if (N === 1) return { x: W / 2, y: H / 2, angle: -Math.PI / 2, wallCount };
      const angle = -Math.PI / 2 + (2 * Math.PI * i) / N;
      return {
        x: W / 2 + circleR * Math.cos(angle),
        y: H / 2 + circleR * Math.sin(angle),
        angle,
        wallCount
      };
    });

    // Identify bidirectional pairs (bend arcs in opposite directions)
    const bidir = new Set();
    transitions.forEach(t => {
      if (t.from !== t.to && transitions.some(u => u.from === t.to && u.to === t.from))
        bidir.add(`${Math.min(t.from, t.to)}-${Math.max(t.from, t.to)}`);
    });

    // Draw edges first (under nodes)
    transitions.forEach(({ from, to }) => {
      const color = TRAIL_COLORS[from % TRAIL_COLORS.length];
      const isActive = (from === activeGoalIdx);
      const lw = isActive ? 2.5 : 1.5;
      const p1 = nodes[from], p2 = nodes[to];

      if (from === to) {
        // Self-loop: small arc radiating outward from the ring
        const outAngle = p1.angle;
        const lx = p1.x + Math.cos(outAngle) * (R + R * 1.0);
        const ly = p1.y + Math.sin(outAngle) * (R + R * 1.0);
        const loopR = R * 0.72;
        ctx.save();
        ctx.strokeStyle = color; ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.arc(lx, ly, loopR, 0.3, Math.PI * 2 - 0.3, false);
        ctx.stroke();
        _arrowHead(ctx, lx + Math.sin(0.3) * loopR, ly + loopR * Math.cos(0.3) * 0.1 + loopR * 0.95,
          Math.PI * 0.5 + 0.3, 7, color);
        ctx.restore();
      } else {
        const key = `${Math.min(from, to)}-${Math.max(from, to)}`;
        const bend = bidir.has(key)
          ? (from < to ? -R * 1.6 : R * 1.6)
          : -R * 0.5;
        _curvedArrow(ctx, p1, p2, R, bend, color, lw);
      }
    });

    // Which goals have been visited in the trace so far?
    const visitedGoals = new Set(trajectories.map(t => t.goalIndex));

    // Draw nodes on top
    for (let i = 0; i < N; i++) {
      const { x, y, wallCount } = nodes[i];
      const isActive = i === activeGoalIdx;
      const isVisited = visitedGoals.has(i);
      const color = TRAIL_COLORS[i % TRAIL_COLORS.length];
      ctx.beginPath();
      if (wallCount === 2) {
        ctx.rect(x - R, y - R, 2 * R, 2 * R);
      } else if (wallCount === 1) {
        ctx.moveTo(x, y - R);
        ctx.lineTo(x + R, y);
        ctx.lineTo(x, y + R);
        ctx.lineTo(x - R, y);
        ctx.closePath();
      } else {
        ctx.arc(x, y, R, 0, Math.PI * 2);
      }
      ctx.fillStyle = isActive ? color : (isVisited ? '#e8f5e9' : '#f5f5f5');
      ctx.fill();
      ctx.strokeStyle = isVisited ? color : '#ccc';
      ctx.lineWidth = isActive ? 3 : 2; ctx.stroke();
      ctx.fillStyle = isActive ? '#fff' : (isVisited ? color : '#bbb');
      ctx.font = `bold ${Math.max(8, R - 2)}px Inter, Arial, sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(`G${i + 1}`, x, y);
    }
  }

  function proofWalls(goal) {
    const [xWall = null, yWall = null] = goal.wall || [];
    return [
      goal.walls?.find(wall => wall.type === 'vertical')?.x1 ?? xWall,
      goal.walls?.find(wall => wall.type === 'horizontal')?.y1 ?? yWall,
    ];
  }

  function proofRobots(frame) {
    return (frame || []).filter(([color]) => !OBSTACLE_CHARS.has(color));
  }

  // Canonicalize a goal frame independently of the preview grid. A robot
  // may anchor the frame in any of the four Master Grid orientations.
  function proofEndpoint(positions, [xWall, yWall], visibility) {
    if (positions.length === 0) return null;
    if (!positions.some(([, x]) => xWall !== null && Math.abs(x - xWall) <= visibility)) xWall = null;
    if (!positions.some(([, , y]) => yWall !== null && Math.abs(y - yWall) <= visibility)) yWall = null;

    let canonical = null;
    for (const [, refX, refY] of positions) {
      for (const angle of [0, 90, 180, 270]) {
        const robots = positions.map(([color, x, y]) =>
          JSON.stringify([color, ...rotatePoint(x - refX, y - refY, angle)])).sort();
        const walls = rotateWalls(xWall === null ? null : xWall - refX,
          yWall === null ? null : yWall - refY, angle);
        const candidate = JSON.stringify([robots, walls]);
        if (canonical === null || candidate < canonical.key) {
          canonical = { key: candidate, alignments: [] };
        }
        if (candidate === canonical.key) canonical.alignments.push({ refX, refY, angle });
      }
    }
    return canonical;
  }

  function alignProofBox(box, from, to) {
    if (!box) return null;
    const angle = (from.angle - to.angle + 360) % 360;
    const corners = [
      [box.xmin, box.ymin], [box.xmin, box.ymax],
      [box.xmax, box.ymin], [box.xmax, box.ymax],
    ].map(([x, y]) => {
      const [rx, ry] = rotatePoint(x - from.refX, y - from.refY, angle);
      return [rx + to.refX, ry + to.refY];
    });
    const xs = corners.map(([x]) => x);
    const ys = corners.map(([, y]) => y);
    return { xmin: Math.min(...xs), xmax: Math.max(...xs), ymin: Math.min(...ys), ymax: Math.max(...ys) };
  }

  function proofUncoloredExclusions(points = []) {
    return new Set(points.flatMap(point => {
      if (point.length === 2) return [point.join(',')];
      const [color, x, y] = point;
      return color === '-' ? [`${x},${y}`] : [];
    }));
  }

  function proofPlayableCells(walls, robots) {
    const sides = walls.map((wall, axis) => {
      if (wall === null || robots.length === 0) return 0;
      const side = Math.sign(robots[0][axis + 1] - wall);
      return robots.every(robot => Math.sign(robot[axis + 1] - wall) === side) ? side : 0;
    });

    return (x, y) => [x, y].every((coordinate, axis) => {
      const wall = walls[axis];
      if (wall === null) return true;
      const side = Math.sign(coordinate - wall);
      return side !== 0 && (sides[axis] === 0 || side === sides[axis]);
    });
  }

  function proofWallWellFormedness(source, sourceWalls, target, targetWalls, start, end, visibility) {
    const angle = (start.angle - end.angle + 360) % 360;
    const relative = [0, 1].map(axis => targetWalls[axis] === null ? null
      : targetWalls[axis] - (axis === 0 ? start.refX : start.refY));
    const aligned = rotateWalls(...relative, angle).map((wall, axis) => wall === null ? null
      : wall + (axis === 0 ? end.refX : end.refY));
    const inverse = (360 - angle) % 360;
    const issues = [];

    function checkBox(goal, axis, wall, label) {
      const box = goal.boundaries;
      if (!box) {
        issues.push(`${label} box unavailable`);
        return;
      }
      const [min, max, otherMin, otherMax] = axis === 0
        ? [box.xmin, box.xmax, box.ymin, box.ymax]
        : [box.ymin, box.ymax, box.xmin, box.xmax];
      const playable = proofPlayableCells(proofWalls(goal), (goal.grids || []).flatMap(proofRobots));
      const targetPoints = goal.gridExclusivePoints?.slice(1);
      const exclusions = (targetPoints?.length ? targetPoints : [goal.exclusive_points]).map(proofUncoloredExclusions);
      for (let coordinate = Math.max(min + 1, wall - visibility); coordinate <= Math.min(max - 1, wall + visibility); coordinate++) {
        for (let other = otherMin + 1; other < otherMax; other++) {
          const x = axis === 0 ? coordinate : other;
          const y = axis === 0 ? other : coordinate;
          if (!playable(x, y)) continue;
          const key = `${x},${y}`;
          if (!exclusions.every(set => set.has(key))) {
            issues.push(`${label} wall is visible from an eligible interior box cell`);
            return;
          }
        }
      }
    }

    for (const axis of [0, 1]) {
      const axisName = axis === 0 ? 'X' : 'Y';
      if (sourceWalls[axis] !== null && aligned[axis] !== null) {
        if (sourceWalls[axis] !== aligned[axis]) issues.push(`${axisName} walls do not align`);
      } else if (aligned[axis] !== null) {
        checkBox(source, axis, aligned[axis], `Next goal's ${axisName}`);
      } else if (sourceWalls[axis] !== null) {
        const relativeWall = sourceWalls[axis] - (axis === 0 ? end.refX : end.refY);
        const inTarget = rotateWalls(axis === 0 ? relativeWall : null, axis === 1 ? relativeWall : null, inverse);
        const targetAxis = inTarget[0] === null ? 1 : 0;
        const wall = inTarget[targetAxis] + (targetAxis === 0 ? start.refX : start.refY);
        checkBox(target, targetAxis, wall, `Source goal's ${axisName}`);
      }
    }
    return issues;
  }

  function proofGoalMatches(goals, visibility) {
    const starts = new Map();
    const inputs = goals.map((goal, index) => {
      if (!goal.grids || goal.grids.length < 2) return null;
      const frames = goal.grids.map(proofRobots);
      const walls = proofWalls(goal);
      const start = proofEndpoint(frames[0], walls, visibility);
      if (start) {
        if (!starts.has(start.key)) starts.set(start.key, []);
        starts.get(start.key).push({ index, start, goal, walls });
      }
      return { goal, frames, walls };
    });

    return inputs.map(input => {
      if (!input) return { strong: [], alignedBoxes: [] };
      const { goal, frames, walls } = input;
      const end = frames.at(-1);
      const alignedBoxes = [];
      const endpoint = proofEndpoint(end, walls, visibility);
      const strong = (starts.get(endpoint?.key) || []).flatMap(({ index, start, goal: target, walls: targetWalls }) => {
        // A single canonical end frame suffices. Other matching start
        // frames capture all relative alignments for symmetric goals.
        const endFrame = endpoint.alignments[0];
        let failedCheck;
        for (const startFrame of start.alignments) {
          const issues = proofWallWellFormedness(goal, walls, target, targetWalls, startFrame, endFrame, visibility);
          const box = alignProofBox(target.boundaries, startFrame, endFrame);
          const check = { index, box, issues };
          if (issues.length === 0) {
            alignedBoxes.push(check);
            return [index];
          }
          failedCheck ??= check;
        }
        if (failedCheck) alignedBoxes.push(failedCheck);
        return [];
      });
      return { strong, alignedBoxes };
    });
  }

  function drawProofTransitions(canvas, matches, nodes, stubs, markerSize) {
    const size = canvas.clientWidth;
    if (!size) return;
    const scale = window.devicePixelRatio || 1;
    canvas.width = Math.round(size * scale);
    canvas.height = Math.round(size * scale);
    const ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);
    const radius = markerSize / 2 + 2;
    const diagramScale = markerSize / 42;
    const points = nodes.map(({ left, top, wallCount }) => ({
      x: left * size / 100, y: top * size / 100, wallCount,
    }));
    const color = '#3e5b83';
    matches.forEach(({ strong }, from) => {
      const point = points[from];
      for (const to of strong) {
        if (from !== to) {
          const bend = matches[to].strong.includes(from) ? 22 : 0;
          _curvedArrow(ctx, point, points[to], radius, bend * diagramScale, color, 1.65);
          continue;
        }
        const angle = nodes[from].angle;
        // Put self-loops outside the circular arrangement.
        const outwardX = Math.sin(angle);
        const outwardY = -Math.cos(angle);
        const sideX = Math.cos(angle);
        const sideY = Math.sin(angle);
        const sx = point.x + outwardX * 15 * diagramScale - sideX * 16 * diagramScale;
        const sy = point.y + outwardY * 15 * diagramScale - sideY * 16 * diagramScale;
        const ex = point.x + outwardX * 16 * diagramScale + sideX * 16 * diagramScale;
        const ey = point.y + outwardY * 16 * diagramScale + sideY * 16 * diagramScale;
        const cx = point.x + outwardX * 49 * diagramScale + sideX * 28 * diagramScale;
        const cy = point.y + outwardY * 49 * diagramScale + sideY * 28 * diagramScale;
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.65;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.bezierCurveTo(point.x + outwardX * 49 * diagramScale - sideX * 28 * diagramScale,
          point.y + outwardY * 49 * diagramScale - sideY * 28 * diagramScale, cx, cy, ex, ey);
        ctx.stroke();
        _arrowHead(ctx, ex, ey, Math.atan2(ey - cy, ex - cx), 8, color);
      }
    });

    for (const { index, otherAngle, incoming } of stubs) {
      const point = points[index];
      const dx = (0.5 + 0.36 * Math.sin(otherAngle)) * size - point.x;
      const dy = (0.5 - 0.36 * Math.cos(otherAngle)) * size - point.y;
      const distance = Math.hypot(dx, dy);
      const ux = dx / distance;
      const uy = dy / distance;
      const offset = nodeEdgeDistance(point.wallCount, radius, ux, uy);
      const length = Math.min(24 * diagramScale, distance / 3);
      const nearX = point.x + ux * offset;
      const nearY = point.y + uy * offset;
      const farX = nearX + ux * length;
      const farY = nearY + uy * length;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.65;
      ctx.beginPath();
      ctx.moveTo(nearX, nearY);
      ctx.lineTo(farX, farY);
      ctx.stroke();
      _arrowHead(ctx, incoming ? nearX : farX, incoming ? nearY : farY,
        Math.atan2(dy, dx) + (incoming ? Math.PI : 0), 7, color);
    }
  }

  function renderProofGraph(stage, goals, matches, goalIds = goals.map((_, index) => index), regionGraph = false, layoutCount = null, stubs = []) {
    const plot = stage.querySelector('ol');
    const count = goals.length;
    const slots = layoutCount ?? count;
    const types = ['center', 'wall', 'corner'];
    const labelFor = index => `${regionGraph ? 'R' : 'G'}${goalIds[index] + 1}`;
    stage.hidden = count === 0;
    plot.replaceChildren();

    const markerSize = parseFloat(getComputedStyle(stage).getPropertyValue('--proof-node-size')) || 36;

    // Preserve node spacing for larger goal sets by letting the plot scroll.
    stage.style.minWidth = slots > 1 ? `${Math.ceil((markerSize / 2 + 4) / Math.sin(Math.PI / slots) / 0.36)}px` : '';
    stage.classList.toggle('proof-single-goal', slots === 1);
    const nodes = goals.map((goal, index) => {
      const wallCount = regionGraph ? types.indexOf(goal.type) : goalWallCount(goal);
      const type = types[wallCount];
      const label = labelFor(index);
      const slot = layoutCount === null ? index : goalIds[index];
      const angle = 2 * Math.PI * slot / slots;
      const radius = slots === 1 ? 0 : 36;
      const item = document.createElement('li');
      item.className = 'proof-goal-node';
      const left = 50 + radius * Math.sin(angle);
      const top = 50 - radius * Math.cos(angle);
      item.style.left = `${left}%`;
      item.style.top = `${top}%`;
      const { strong } = matches[index];
      const labels = targets => targets.map(labelFor).join(', ');
      const description = regionGraph
        ? `${goal.iterative ? 'iterative ' : ''}${type} region containing ${goal.members.map(member => `G${member + 1}`).join(', ')}`
        : `${type} goal`;
      item.title = `${label}, ${description}. Strong matches: ${labels(strong) || 'none'}.`;
      const external = stubs.filter(stub => stub.index === index).map(({ incoming, other }) =>
        `${incoming ? `R${other + 1} → ${label}` : `${label} → R${other + 1}`}`);
      if (external.length) item.title += '\n' + external.join('\n');
      item.setAttribute('aria-label', item.title);
      const checks = new Set(matches[index].alignedBoxes.map(({ index: target, box, issues }) => {
        const bounds = box ? `X [${box.xmin}, ${box.xmax}], Y [${box.ymin}, ${box.ymax}]` : 'unavailable';
        const result = issues.length ? issues.join('; ') : 'passed';
        return `G${goalIds[target] + 1} · Aligned box: ${bounds} · Wall check: ${result}`;
      }));
      if (checks.size) item.title += '\n' + [...checks].join('\n');

      const marker = document.createElement('span');
      marker.className = `proof-goal-marker proof-${type}`;
      marker.setAttribute('aria-hidden', 'true');
      const text = document.createElement('span');
      text.textContent = label;
      item.append(marker, text);
      plot.append(item);
      return { left, top, wallCount, angle };
    });
    const draw = () => drawProofTransitions(stage.querySelector('canvas'), matches, nodes, stubs, markerSize);
    draw();
    return draw;
  }

  function proofMatchSummary(goals, matches) {
    const solid = matches.reduce((total, { strong }) => total + strong.length, 0);
    return `${goals.length} ${goals.length === 1 ? 'goal' : 'goals'} · ${solid} ${solid === 1 ? 'transition' : 'transitions'}`;
  }

  function proofConnectivity(matches) {
    if (!matches.length) return { status: 'unchecked', text: 'Add a goal to check strong connectivity.' };
    const outgoing = matches.map(({ strong }) => strong);
    const incoming = matches.map(() => []);
    outgoing.forEach((targets, from) => {
      for (const to of targets) incoming[to].push(from);
    });

    // Reaching every goal from G1 in both graph directions suffices.
    function reachable(adjacency) {
      const visited = new Set([0]);
      for (const from of visited) {
        for (const to of adjacency[from]) visited.add(to);
      }
      return visited;
    }

    const forward = reachable(outgoing);
    const backward = reachable(incoming);
    const unreachable = matches.findIndex((_, index) => !forward.has(index));
    if (unreachable !== -1) return { status: 'fail', text: `Fail. G1 cannot reach G${unreachable + 1}.` };
    const noReturn = matches.findIndex((_, index) => !backward.has(index));
    if (noReturn !== -1) return { status: 'fail', text: `Fail. G${noReturn + 1} cannot reach G1.` };
    return { status: 'pass', text: 'Pass. Every goal can reach every other goal along directed arrows.' };
  }

  function proofIterativeGoal(goal, index, matches) {
    if (!matches[index].strong.includes(index) || goal.grids?.length !== 2 ||
        Number(goal.gridSteps?.[1] ?? goal.steps) !== 1) return false;
    const start = proofRobots(goal.grids[0]);
    const end = proofRobots(goal.grids[1]);
    if (start.length === 0 || start.length !== end.length) return false;
    const [color, sx, sy] = start[0];
    const [xWall, yWall] = proofWalls(goal);
    const key = positions => positions.map(robot => JSON.stringify(robot)).sort().join(';');
    const endKey = key(end);
    return end.some(([endColor, ex, ey]) => {
      const dx = ex - sx;
      const dy = ey - sy;
      return endColor === color && (dx === 0) !== (dy === 0) &&
        (xWall === null || dx === 0) && (yWall === null || dy === 0) &&
        key(start.map(([c, x, y]) => [c, x + dx, y + dy])) === endKey;
    });
  }

  function proofRegions(goals, matches) {
    const iterative = goals.map((goal, index) => proofIterativeGoal(goal, index, matches));
    const neighbors = goals.map(() => new Set());
    matches.forEach(({ strong }, from) => {
      if (iterative[from]) return;
      for (const to of strong) {
        if (iterative[to]) continue;
        neighbors[from].add(to);
        neighbors[to].add(from);
      }
    });

    const assigned = new Set();
    const regions = [];
    goals.forEach((_, index) => {
      if (assigned.has(index)) return;
      const component = new Set([index]);
      for (const goal of component) {
        assigned.add(goal);
        for (const neighbor of neighbors[goal]) component.add(neighbor);
      }
      const members = [...component].sort((a, b) => a - b);
      const wallCount = Math.max(...members.map(member => goalWallCount(goals[member])));
      regions.push({ members, iterative: iterative[index], type: ['center', 'wall', 'corner'][wallCount] });
    });
    return regions;
  }

  function proofRegionTransitions(regions, matches) {
    const regionOf = new Map();
    const outgoing = regions.map(({ members }, index) => {
      members.forEach(member => regionOf.set(member, index));
      return new Set();
    });

    matches.forEach(({ strong }, source) => {
      const from = regionOf.get(source);
      for (const target of strong) {
        const to = regionOf.get(target);
        if (from !== to || regions[from].iterative) outgoing[from].add(to);
      }
    });

    return outgoing.map(targets => ({ strong: [...targets], alignedBoxes: [] }));
  }

  function proofRegionPatterns(regions, matches) {
    const edges = matches.map(({ strong }) => new Set(strong));
    const central = regions.flatMap((region, index) =>
      region.type === 'center' && region.iterative && edges[index].has(index) ? [index] : []);
    const isWall = index => regions[index].type === 'wall' && !regions[index].iterative;
    const cycles = [];
    for (const a of central) {
      for (const b of [...edges[a]].filter(isWall)) {
        for (const c of central.filter(index => index > a && edges[b].has(index))) {
          for (const d of [...edges[c]].filter(index => index !== b && isWall(index) && edges[index].has(a))) {
            const cycle = [a, b, c, d];
            const internalEdges = cycle.reduce((count, from) =>
              count + cycle.filter(to => edges[from].has(to)).length, 0);
            if (internalEdges === 6) cycles.push(cycle);
          }
        }
      }
    }

    if (cycles.length !== 1) return { cycles, corners: [] };

    const remaining = new Set(regions.map((_, index) => index).filter(index => !cycles[0].includes(index)));
    const outgoing = edges.map((targets, from) => [...targets].filter(to => to !== from && remaining.has(to)));
    const incoming = regions.map(() => []);
    for (const from of remaining) {
      for (const to of outgoing[from]) incoming[to].push(from);
    }

    const corners = [];
    const seen = new Set();
    for (const start of remaining) {
      if (seen.has(start)) continue;
      const component = new Set([start]);
      for (const node of component) {
        seen.add(node);
        for (const neighbor of [...outgoing[node], ...incoming[node]]) component.add(neighbor);
      }

      const members = [...component];
      const heads = members.filter(node => incoming[node].length === 0);
      const path = new Set();
      let next = heads.length === 1 ? heads[0] : undefined;
      while (next !== undefined && !path.has(next) && outgoing[next].length <= 1) {
        path.add(next);
        [next] = outgoing[next];
      }
      const ordered = [...path];
      const pass = next === undefined && ordered.length === members.length &&
        regions[ordered.at(-1)].type === 'corner' && ordered.every((node, index) => {
          const { type, iterative } = regions[node];
          const alternates = index === 0 || regions[ordered[index - 1]].type !== type;
          return alternates && (type === 'corner' && !iterative && !edges[node].has(node) ||
            type === 'wall' && iterative && edges[node].has(node));
        });
      corners.push({ pass, members: pass ? ordered : members.sort((a, b) => a - b) });
    }
    return { cycles, corners };
  }

  function proofInducedMatches(members, matches) {
    const localIds = new Map(members.map((member, localIndex) => [member, localIndex]));
    const localTargets = targets => targets.filter(target => localIds.has(target)).map(target => localIds.get(target));
    return members.map(member => {
      const { strong, alignedBoxes } = matches[member];
      return {
        strong: localTargets(strong),
        alignedBoxes: alignedBoxes.filter(({ index }) => localIds.has(index))
          .map(check => ({ ...check, index: localIds.get(check.index) })),
      };
    });
  }

  function proofPatternStubs(members, matches) {
    const localIds = new Map(members.map((member, index) => [member, index]));
    return matches.flatMap(({ strong }, source) => strong.flatMap(target => {
      if (localIds.has(source) === localIds.has(target)) return [];
      const incoming = localIds.has(target);
      const other = incoming ? source : target;
      return [{ index: localIds.get(incoming ? target : source), other, incoming,
        otherAngle: 2 * Math.PI * other / matches.length }];
    }));
  }

  function renderProofPatternGraph(stageId, regions, matches, members) {
    document.getElementById(`${stageId}-viewport`).hidden = members.length === 0;
    const stage = document.getElementById(stageId);
    renderProofGraph(stage, members.map(member => regions[member]),
      proofInducedMatches(members, matches), members, true, regions.length, proofPatternStubs(members, matches));
  }

  function renderProofRegionPatterns(regions, matches) {
    const { cycles, corners } = proofRegionPatterns(regions, matches);
    const cycleResult = document.getElementById('proof-pattern-result');
    const cornerResult = document.getElementById('proof-corners-result');
    const labels = ids => ids.map(index => `R${index + 1}`);
    const unique = cycles.length === 1;
    renderProofPatternGraph('proof-pattern-stage', regions, matches, unique ? cycles[0] : []);
    renderProofPatternGraph('proof-corners-stage', regions, matches, corners.flatMap(({ members }) => members));
    cycleResult.dataset.result = regions.length ? (unique ? 'pass' : 'fail') : '';
    cycleResult.textContent = unique
      ? `Pass. ${labels([...cycles[0], cycles[0][0]]).join(' → ')} matches the four-region pattern.`
      : regions.length ? `Fail. Expected one four-region pattern and found ${cycles.length}.`
        : 'Add goals to check for a four-region pattern.';

    const pass = corners.length > 0 && corners.every(component => component.pass);
    cornerResult.dataset.result = unique ? (pass ? 'pass' : 'fail') : '';
    cornerResult.textContent = !unique ? 'Special corners require a unique four-region pattern.'
      : !corners.length ? 'Fail. No component remains after removing the four-region pattern.'
        : `${pass ? 'Pass' : 'Fail'}. ${corners.map(({ pass, members }) =>
          `${labels(members).join(pass ? ' → ' : ', ')} (${pass ? 'matches' : 'fails'})`).join(' · ')}.`;
  }

  function renderProofRegions(goals, matches) {
    const regions = proofRegions(goals, matches);
    const list = document.getElementById('proof-region-list');
    const summary = document.getElementById('proof-region-summary');
    const remaining = regions.filter(region => !region.iterative && region.type === 'center').length;
    const count = regions.length;
    summary.textContent = count
      ? `${count} ${count === 1 ? 'region' : 'regions'}${remaining ? ` · ${remaining} without a wall or corner goal` : ''}.`
      : 'Add a goal to identify regions.';
    summary.dataset.result = remaining ? 'fail' : '';
    document.getElementById('proof-region-overview').hidden = count === 0;
    const regionMatches = proofRegionTransitions(regions, matches);
    renderProofGraph(document.getElementById('proof-region-stage'), regions, regionMatches, undefined, true);
    renderProofRegionPatterns(regions, regionMatches);
    list.replaceChildren();
    regions.forEach(({ members, iterative, type }, index) => {
      const item = document.createElement('li');
      const name = iterative ? `Iterative region (${type})` : `${type[0].toUpperCase()}${type.slice(1)} region`;
      const heading = document.createElement('h5');
      heading.className = 'proof-region-heading';
      heading.textContent = `R${index + 1} · ${name}`;
      const viewport = document.createElement('div');
      viewport.className = 'proof-region-viewport';
      const stage = document.createElement('div');
      stage.className = 'proof-goal-stage proof-region-stage';
      const canvas = document.createElement('canvas');
      canvas.setAttribute('aria-hidden', 'true');
      const nodes = document.createElement('ol');
      nodes.className = 'proof-goal-plot';
      nodes.setAttribute('aria-label', `Goals and transitions in region R${index + 1}`);
      stage.append(canvas, nodes);
      viewport.append(stage);
      item.append(heading, viewport);
      list.append(item);

      renderProofGraph(stage, members.map(member => goals[member]), proofInducedMatches(members, matches), members);
    });
  }

  function plotProofGoals() {
    const goals = window.activeSimulationConfigs || [];
    const visibility = Number(document.getElementById('visibility_range')?.value) || 1;
    const matches = proofGoalMatches(goals, visibility);
    document.getElementById('proof-goal-count').textContent = proofMatchSummary(goals, matches);
    const connectivity = proofConnectivity(matches);
    const result = document.getElementById('proof-connectivity-result');
    result.dataset.result = connectivity.status;
    result.textContent = connectivity.text;
    renderProofRegions(goals, matches);
    document.getElementById('proof-goal-empty').hidden = goals.length > 0;
    document.getElementById('proof-goal-legend').hidden = goals.length === 0;
    renderProofGraph(document.getElementById('proof-goal-stage'), goals, matches);
  }

  // --- Init (called every time panel opens) ---
  function init() {
    // Grid first (it loads the obstacles), then the goal list so the first goal can be checked against them
    populateGridSizeSelect();
    populateGoalSelect();
    render();

    if (initialized) return;
    initialized = true;

    const proofDialog = document.getElementById('proof-dialog');
    proofDialog?.querySelectorAll('[data-proof-step]').forEach(button => {
      button.addEventListener('click', () => {
        document.getElementById(button.dataset.proofStep)?.closest('section')?.scrollIntoView({ block: 'start' });
      });
    });
    document.getElementById('open-proof-dialog')?.addEventListener('click', () => {
      proofDialog.showModal();
      proofDialog.scrollTop = 0;
      plotProofGoals();
    });
    window.addEventListener('resize', () => {
      if (proofDialog?.open) plotProofGoals();
    });

    ["boundary-xmin", "boundary-xmax", "boundary-ymin", "boundary-ymax"].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("change", applyBoundaries);
        el.addEventListener("input", applyBoundaries);
      }
    });

    document.getElementById('rotate-current-robots-btn')?.addEventListener('click', rotateCurrentRobots);

    const sel = document.getElementById("goal-select");
    if (sel) {
      sel.addEventListener("change", () => {
        const idx = parseInt(sel.value);
        if (!isNaN(idx)) {
          loadCurrentSelection(idx, false);
        } else {
          robots = [];
          render();
        }
      });
    }

    const nextBtn = document.getElementById('next-step-btn');
    if (nextBtn) nextBtn.addEventListener('click', nextStep);

    const prevBtn = document.getElementById('prev-step-btn');
    if (prevBtn) prevBtn.addEventListener('click', prevStep);

    const resetBtn = document.getElementById('reset-step-btn');
    if (resetBtn) resetBtn.addEventListener('click', resetStep);

    const playBtn = document.getElementById('play-pause-btn');
    if (playBtn) playBtn.addEventListener('click', togglePlay);

    const showBoxChk = document.getElementById('show-goal-box');
    if (showBoxChk) showBoxChk.addEventListener('change', () => {
      if (!showBoxChk.checked) pendingGoalBox = null;
      render();
    });

    const ghostChk = document.getElementById('ghost-mode-chk');
    if (ghostChk) ghostChk.addEventListener('change', () => {
      ghostMode = ghostChk.checked;
      if (!ghostMode) trajectories = [];
      render();
    });

    const automChk = document.getElementById('automaton-chk');
    if (automChk) automChk.addEventListener('change', () => {
      showAutomaton = automChk.checked;
      const cont = document.getElementById('automaton-container');
      const area = document.getElementById('canvas-area');
      if (cont) cont.style.display = showAutomaton ? 'block' : 'none';
      if (area && showAutomaton) {
        // Side-by-side if the column is wide enough (≥630px), else stack vertically
        const wide = area.offsetWidth >= 630;
        area.style.flexDirection = wide ? 'row' : 'column';
        area.style.alignItems = 'center';
      } else if (area) {
        area.style.flexDirection = 'row';
        area.style.alignItems = 'center';
      }
      if (showAutomaton) { automatonCache = null; drawAutomaton(); }
    });

    // Sync initial checkbox states into JS variables (in case checkboxes are pre-checked in HTML)
    if (ghostChk) {
      ghostMode = ghostChk.checked;
    }
    if (automChk) {
      showAutomaton = automChk.checked;
      const cont = document.getElementById('automaton-container');
      const area = document.getElementById('canvas-area');
      if (cont) cont.style.display = showAutomaton ? 'block' : 'none';
      if (area && showAutomaton) {
        const wide = area.offsetWidth >= 630;
        area.style.flexDirection = wide ? 'row' : 'column';
        area.style.alignItems = 'center';
      }
      if (showAutomaton) { automatonCache = null; drawAutomaton(); }
    }

    const gridSizeSel = document.getElementById('grid-size-select');
    if (gridSizeSel) gridSizeSel.addEventListener('change', () => {
      if (gridSizeSel.value === 'preset-6') {
        applyGridSize({ xmin: -6, xmax: 6, ymin: -6, ymax: 6 });
      } else {
        const sizes = computeGridSizes();
        applyGridSize(sizes[parseInt(gridSizeSel.value)]);
      }
    });

    // Sync visibility display label from the page's visibility_range param input
    function syncVisDisplay() {
      const pageVis = parseInt(document.getElementById('visibility_range')?.value);
      const val = (!isNaN(pageVis) && pageVis > 0) ? pageVis
        : (typeof defaultVisibility !== 'undefined' ? defaultVisibility : 1);
      const dispEl = document.getElementById('visibility-display');
      if (dispEl) dispEl.textContent = val;
      populateGridSizeSelect();
    }
    syncVisDisplay();
    const visRangeInput = document.getElementById('visibility_range');
    if (visRangeInput) visRangeInput.addEventListener('input', syncVisDisplay);

    document.addEventListener('keydown', (e) => {
      // Only act when the movement panel is visible
      if (document.getElementById('proof-dialog')?.open) return;
      const panel = document.getElementById('movement-grid-canvas');
      if (!panel || !panel.offsetParent) return;
      // Block only if focus is on a text-entry field that is NOT inside the movement column
      const movementCol = document.getElementById('movement-column');
      const focused = document.activeElement;
      const isTextEntry = ['INPUT', 'TEXTAREA'].includes(focused?.tagName) &&
        focused?.type !== 'checkbox' && focused?.type !== 'radio';
      const insidePanel = movementCol && movementCol.contains(focused);
      if (isTextEntry && !insidePanel) return;
      if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
      else if (e.code === 'ArrowRight') { e.preventDefault(); stopPlay(); nextStep(); }
      else if (e.code === 'ArrowLeft') { e.preventDefault(); stopPlay(); prevStep(); }
    });
  }

  // The preset overview uses the same analysis without starting the simulator.
  window.analyzeProofGoals = function (goals, visibility) {
    const matches = proofGoalMatches(goals, visibility);
    const regions = proofRegions(goals, matches);
    const regionMatches = proofRegionTransitions(regions, matches);
    return {
      connectivity: proofConnectivity(matches),
      matches,
      regions,
      regionMatches,
      ...proofRegionPatterns(regions, regionMatches),
    };
  };
  if (!document.getElementById('movement-grid-canvas')) {
    window.renderProofGraph = renderProofGraph;
    window.renderProofSubgraph = (stage, regions, matches, members) =>
      renderProofGraph(stage, members.map(index => regions[index]), proofInducedMatches(members, matches),
        members, true, regions.length, proofPatternStubs(members, matches));
    return;
  }

  // --- Auto-init on page load ---
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // --- Public API ---
  window.initMovementGrid = init;
  window.refreshMovementGoalSelect = populateGoalSelect;
})();
