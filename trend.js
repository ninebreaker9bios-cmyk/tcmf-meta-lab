'use strict';

let trendCar;
let trendCondition = '';

function timeTrend(runs) {
  const sorted = [...runs].sort((a, b) => {
    const first = validDate(a.date) ? a.date : '9999';
    const second = validDate(b.date) ? b.date : '9999';
    return first.localeCompare(second);
  });
  const stats = timeStats(sorted.map(run => run.seconds));
  const padding = Math.max((stats.worst - stats.best) * 0.15, 0.01);
  const low = Math.max(0, stats.best - padding);
  const high = stats.worst + padding;
  const x = index => sorted.length === 1 ? 355 : 92 + (index / (sorted.length - 1)) * 526;
  const y = seconds => 18 + ((seconds - low) / (high - low)) * 132;
  const guides = [low, (low + high) / 2, high].map(value => `<g class="trend-guide">
    <line x1="92" y1="${y(value)}" x2="618" y2="${y(value)}"/>
    <text x="83" y="${y(value)}" text-anchor="end" dominant-baseline="middle">${time(value)}</text>
  </g>`).join('');
  const points = sorted.map((run, index) => `${x(index)},${y(run.seconds)}`).join(' ');
  const dateLabel = run => validDate(run.date) ? run.date : '日付不明';
  const labels = sorted.length === 1
    ? `<text x="355" y="174" text-anchor="middle">${esc(dateLabel(sorted[0]))}</text>`
    : `<text x="92" y="174">${esc(dateLabel(sorted[0]))}</text>
      <text x="618" y="174" text-anchor="end">${esc(dateLabel(sorted.at(-1)))}</text>`;
  return `<figure class="time-trend">
    <svg viewBox="0 0 640 184" role="img" aria-label="同一条件の走行タイム推移。上ほど速い。">
      ${guides}
      ${sorted.length > 1 ? `<polyline class="trend-series" points="${points}"/>` : ''}
      ${sorted.map((run, index) => `<circle class="trend-point" cx="${x(index)}" cy="${y(run.seconds)}" r="4">
        <title>${esc(dateLabel(run))} · ${time(run.seconds)}</title></circle>`).join('')}
      ${labels}
    </svg>
    <figcaption>${sorted.length} 件 ／ ベスト ${time(stats.best)} ／ 平均 ${time(stats.average)}</figcaption>
  </figure>`;
}

function renderVehicleTrend(car) {
  const panel = $('vehicle-trend');
  if (!panel) return;
  if (trendCar !== car?.id) {
    trendCar = car?.id;
    trendCondition = '';
  }
  const byCondition = new Map();
  if (car) {
    for (const run of data.runs) {
      if (run.car !== car.id) continue;
      const key = groupKey(run);
      if (!byCondition.has(key)) byCondition.set(key, []);
      byCondition.get(key).push(run);
    }
  }
  if (!byCondition.has(trendCondition)) trendCondition = byCondition.keys().next().value ?? '';
  panel.innerHTML = `<h3>タイム推移</h3>${byCondition.size ? `<label>走行条件<select id="trend-condition">
    ${[...byCondition].map(([key, runs]) => `<option value="${esc(key)}" ${key === trendCondition ? 'selected' : ''}>${esc(conditionLabel(key))}（${runs.length}件）</option>`).join('')}
  </select></label>${timeTrend(byCondition.get(trendCondition))}` : '<p class="muted">この車両の走行記録がありません。</p>'}`;
  if ($('trend-condition')) $('trend-condition').onchange = event => {
    trendCondition = event.target.value;
    renderVehicleTrend(car);
    $('trend-condition').focus({preventScroll: true});
  };
}
