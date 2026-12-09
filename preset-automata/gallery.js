(function () {
  const list = document.getElementById('executions');
  const redraw = new Map();
  const observer = new ResizeObserver(entries => {
    for (const { target } of entries) redraw.get(target)();
  });

  function append(parent, tag, className = '', label = '') {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (label) element.textContent = label;
    parent.append(element);
    return element;
  }

  function draw(parent, title, nodes, matches, regions = false, members = null, message = '') {
    const figure = append(parent, 'figure');
    append(figure, 'figcaption', '', title);
    if (members?.length === 0) {
      append(figure, 'p', 'graph-note', message);
      return;
    }
    const viewport = append(figure, 'div', 'viewport');
    const stage = append(viewport, 'div', 'stage');
    append(stage, 'canvas').setAttribute('aria-hidden', 'true');
    append(stage, 'ol').setAttribute('aria-label', title);
    redraw.set(viewport, () => members
      ? window.renderProofSubgraph(stage, nodes, matches, members)
      : window.renderProofGraph(stage, nodes, matches, undefined, regions));
    redraw.get(viewport)();
    observer.observe(viewport);
  }

  for (const { title, data } of algorithmPresets) {
    if (!Array.isArray(data?.goals)) continue;
    const visibility = Number(data.visibility_range) || 1;
    const goals = data.goals.map(({ initial_positions, targets, boundary: [xmin, xmax, ymin, ymax], wall }) => ({
      grids: [initial_positions, ...targets.map(target => target[1])],
      gridSteps: [0, ...targets.map(target => target[0])],
      gridExclusivePoints: [[], ...targets.map(target => target[2])],
      boundaries: { xmin, xmax, ymin, ymax },
      wall,
    }));
    const { matches, regions, regionMatches, connectivity, cycles, corners } =
      window.analyzeProofGoals(goals, visibility);
    const connected = connectivity.status === 'pass';
    const repeatable = cycles.length === 1;
    const specialCorners = repeatable && corners.length > 0 && corners.every(component => component.pass);
    const pass = connected && repeatable && specialCorners;
    const article = append(list, 'article');
    const header = append(article, 'header', 'execution');
    append(header, 'h2', '', title);
    append(header, 'span', '', `v = ${visibility} · ${goals.length} goals · ${regions.length} regions`);
    append(header, 'strong', `verdict ${pass ? 'pass' : 'fail'}`, pass ? 'Pass' : 'Does not pass');
    const checks = append(article, 'ul', 'checks');
    checks.setAttribute('aria-label', 'Structural proof checks');
    for (const [label, passed] of [['Strong connectivity', connected], ['Repeatable pattern', repeatable],
      ['Special corners', repeatable ? specialCorners : null]]) {
      const status = passed === null ? 'Not checked' : passed ? 'Pass' : 'Fail';
      append(checks, 'li', passed === null ? '' : passed ? 'pass' : 'fail', `${label} · ${status}`);
    }
    const graphs = append(article, 'div', 'graphs');
    draw(graphs, 'Goal automaton', goals, matches);
    draw(graphs, 'Region automaton', regions, regionMatches, true);
    draw(graphs, 'Repeatable pattern', regions, regionMatches, true, repeatable ? cycles[0] : [],
      cycles.length ? `${cycles.length} patterns found. A unique pattern is required.` : 'No repeatable pattern found.');
    draw(graphs, 'Special corners', regions, regionMatches, true, corners.flatMap(component => component.members),
      repeatable ? 'No regions remain after removing the pattern.' : 'Requires a unique repeatable pattern.');
  }
})();
