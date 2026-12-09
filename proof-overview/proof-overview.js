(function () {
  function presetGoals(goals) {
    return goals.map(({ initial_positions, targets, boundary, wall }) => {
      const [xmin, xmax, ymin, ymax] = boundary;
      return {
        grids: [initial_positions, ...targets.map(target => target[1])],
        gridSteps: [0, ...targets.map(target => target[0])],
        gridExclusivePoints: [[], ...targets.map(target => target[2])],
        boundaries: { xmin, xmax, ymin, ymax },
        wall,
      };
    });
  }

  function analyzePreset({ title, data }) {
    const visibility = Number(data.visibility_range) || 1;
    const goals = presetGoals(data.goals);
    const analysis = window.analyzeProofGoals(goals, visibility);
    const patternPass = analysis.cycles.length === 1;
    const cornerPass = analysis.corners.length > 0 && analysis.corners.every(corner => corner.pass);
    return {
      title, visibility, goalCount: goals.length, analysis, patternPass, cornerPass,
      pass: analysis.connectivity.status === 'pass' && patternPass && cornerPass,
    };
  }

  function append(parent, tag, text, className = '') {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (className) element.className = className;
    parent.append(element);
    return element;
  }

  function describeRegions(ids, regions, separator) {
    return ids.map(id => {
      const goals = regions[id].members.map(goal => `G${goal + 1}`).join(', ');
      return `R${id + 1} (${goals})`;
    }).join(separator);
  }

  function renderGroup(id, entries) {
    const container = document.getElementById(`${id}-results`);
    document.getElementById(`${id}-title`).append(` · ${entries.length}`);
    if (!entries.length) {
      append(container, 'p', 'No executions in this group.', 'empty');
      return;
    }
    const headings = ['Execution', 'Connectivity', 'Repeatable pattern', 'Special corners'];
    const table = append(container, 'table');
    table.setAttribute('aria-labelledby', `${id}-title`);
    const head = append(append(table, 'thead'), 'tr');
    headings.forEach(label => { append(head, 'th', label).scope = 'col'; });
    const body = append(table, 'tbody');
    for (const { title, visibility, goalCount, analysis, patternPass, cornerPass } of entries) {
      const { connectivity, regions, cycles, corners } = analysis;
      const row = append(body, 'tr');
      const name = append(row, 'th', title);
      name.scope = 'row';
      append(name, 'span', `v = ${visibility} · ${goalCount} goals · ${regions.length} regions`, 'preset-meta');

      const connectivityCell = append(row, 'td', connectivity.text,
        connectivity.status === 'unchecked' ? 'pending' : connectivity.status);
      connectivityCell.dataset.label = headings[1];
      const patternCell = append(row, 'td');
      patternCell.dataset.label = headings[2];
      append(patternCell, 'p', patternPass ? 'Pass · one cycle' : `Fail · ${cycles.length} cycles`, patternPass ? 'pass' : 'fail');
      if (patternPass) append(patternCell, 'p', describeRegions([...cycles[0], cycles[0][0]], regions, ' → '), 'region-path');

      const cornerCell = append(row, 'td');
      cornerCell.dataset.label = headings[3];
      if (!patternPass) {
        append(cornerCell, 'p', 'Not checked · requires one cycle', 'pending');
      } else {
        const verdict = cornerPass ? 'Pass' : 'Fail';
        append(cornerCell, 'p', `${verdict} · ${corners.length} ${corners.length === 1 ? 'component' : 'components'}`, cornerPass ? 'pass' : 'fail');
        for (const component of corners) {
          const label = describeRegions(component.members, regions, component.pass ? ' → ' : ', ');
          append(cornerCell, 'p', component.pass ? label : `${label} (fails)`, 'region-path');
        }
      }
    }
  }

  const results = algorithmPresets.filter(preset => Array.isArray(preset.data?.goals)).map(analyzePreset);
  renderGroup('passing', results.filter(result => result.pass));
  renderGroup('failing', results.filter(result => !result.pass));
})();
