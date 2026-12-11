'use strict';

let compareCategory = '';
let compareChoices = ['', ''];
let compareCondition = '';
let compareNotice = '';

function comparisonVehicles() {
  return buildFleet(catalog, data.cars).flatMap(group => {
    const {shared, profiles} = group;
    const model = shared ? sharedChoice(shared.id) : personalChoice(profiles[0].id);
    return profiles.length
      ? profiles.map((car, index) => ({
        choice: personalChoice(car.id), model, car, shared, category: car.cat,
        name: shared ? shownName(group) : car.name,
        label: profiles.length > 1 ? `${shownName(group)} ／ ${profileName(car, index, group)}` : shownName(group)
      }))
      : [{choice: model, model, shared, category: shownCategory(group), name: shared.name, label: shared.name}];
  });
}

function addToComparison(choice) {
  const vehicles = comparisonVehicles();
  const selected = vehicles.find(vehicle => vehicle.choice === choice);
  if (!selected) return;
  if (selected.category !== compareCategory) {
    compareCategory = selected.category;
    compareChoices = ['', ''];
    compareCondition = '';
  }
  const sameModel = compareChoices.findIndex(value => vehicles.find(vehicle => vehicle.choice === value)?.model === selected.model);
  const empty = compareChoices.indexOf('');
  const target = sameModel >= 0 ? sameModel : empty >= 0 ? empty : 1;
  compareChoices[target] = selected.choice;
  compareNotice = `車両 ${target === 0 ? 'A' : 'B'} に ${selected.name} を設定しました。`;
  page = 'compare';
  render();
  window.scrollTo(0, 0);
}

const compareRating = value => value ? `${value} / 5` : '未評価';
const compareSpeed = new Intl.NumberFormat('ja-JP', {maximumFractionDigits: 6});
const speedText = value => Number.isFinite(value) ? `${compareSpeed.format(value)} km/h` : '未計測';

function signed(value, digits) {
  const absolute = Math.abs(value).toFixed(digits);
  return Number(absolute) === 0 ? absolute : `${value > 0 ? '+' : '−'}${absolute}`;
}

function comparisonRuns(vehicles) {
  const ids = vehicles.map(vehicle => vehicle.car?.id);
  const groups = new Map();
  for (const run of data.runs) {
    const index = ids.indexOf(run.car);
    if (index < 0 || run.cat !== compareCategory) continue;
    const key = groupKey(run);
    if (!groups.has(key)) groups.set(key, [[], []]);
    groups.get(key)[index].push(run.seconds);
  }
  return groups;
}

function timeStats(times) {
  if (!times.length) return null;
  return {
    best: times.reduce((best, seconds) => Math.min(best, seconds), Infinity),
    average: times.reduce((total, seconds) => total + seconds, 0) / times.length
  };
}

function timeComparison(vehicles) {
  const groups = comparisonRuns(vehicles);
  const entries = [...groups].reverse();
  if (!groups.has(compareCondition)) {
    compareCondition = (entries.find(([, times]) => times.every(samples => samples.length)) ?? entries[0])?.[0] ?? '';
  }
  if (!entries.length) return '<p class="muted">選択したカテゴリーに走行記録がありません。</p>';

  const selector = `<label>比較する走行条件<select id="compare-condition">
    ${entries.map(([key, times]) => {
      const label = [...JSON.parse(key)].map((value, index) => index === 2 ? `${value}周` : value).join(' ／ ');
      return `<option value="${esc(key)}" ${key === compareCondition ? 'selected' : ''}>${esc(label)}（A ${times[0].length}件・B ${times[1].length}件）</option>`;
    }).join('')}
  </select></label>`;

  const times = groups.get(compareCondition);
  const [a, b] = times.map(timeStats);
  const timingRow = (label, metric) => `<tr><th scope="row">${label}</th>
    <td>${a ? time(a[metric]) : '記録なし'}</td><td>${b ? time(b[metric]) : '記録なし'}</td>
    <td>${a && b ? signed(b[metric] - a[metric], 3) + ' 秒' : '—'}</td></tr>`;
  return `${selector}<table class="compare-table">
    <thead><tr><th scope="col">タイム</th><th scope="col">A</th><th scope="col">B</th><th scope="col">差（B − A）</th></tr></thead>
    <tbody>${timingRow('ベスト', 'best')}${timingRow('平均', 'average')}
      <tr><th scope="row">走行記録件数</th><td>${times[0].length} 件</td><td>${times[1].length} 件</td><td>—</td></tr>
    </tbody>
  </table>`;
}

function speedComparison(a, b) {
  const measurement = entry => {
    const speed = speedText(entry?.kmh);
    if (!Number.isFinite(entry?.kmh)) return speed;
    const conditions = [entry.conditions, entry.transmission, entry.date].filter(Boolean).join(' ／ ');
    return `${speed}${conditions ? `<small>${esc(conditions)}</small>` : ''}${entry.note ? `<small>${esc(entry.note)}</small>` : ''}`;
  };

  const rows = speedFields.map(([key, title]) => {
    const first = a.car?.speeds?.[key];
    const second = b.car?.speeds?.[key];
    let delta = '—';
    if (Number.isFinite(first?.kmh) && Number.isFinite(second?.kmh)) {
      const compatible = first.conditions === second.conditions && first.transmission === second.transmission;
      delta = compatible ? signed(second.kmh - first.kmh, 3) + ' km/h' : '条件違い';
    }
    return `<tr><th scope="row">${title}</th><td>${measurement(first)}</td><td>${measurement(second)}</td><td>${delta}</td></tr>`;
  }).join('');

  return `<table class="compare-table">
    <thead><tr><th scope="col">最高速</th><th scope="col">A</th><th scope="col">B</th><th scope="col">差（B − A）</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>`;
}

function compareSummary(vehicle, index) {
  const tone = index === 0 ? 'compare-a' : 'compare-b';
  const total = vehicle.car ? data.runs.filter(run => run.car === vehicle.car.id && run.cat === compareCategory).length : 0;
  return `<article class="card compare-summary">
    ${vehiclePhoto(vehicle.car?.id, vehicle.shared)}
    <h3><span class="${tone}">${index === 0 ? 'A' : 'B'}</span> ${esc(vehicle.name)}</h3>
    <dl class="meta-details">
      <dt>共通メタ評価</dt><dd>${badge(vehicle.shared?.classification ?? 'UNVERIFIED')}</dd>
      <dt>個人総合評価</dt><dd>${compareRating(vehicle.car?.rating)}</dd>
      <dt>カテゴリー内の記録</dt><dd>${total} 件</dd>
      <dt>使用感</dt><dd class="compare-notes">${vehicle.car?.note ? esc(vehicle.car.note) : '未記録'}</dd>
    </dl>
  </article>`;
}

function renderComparisonResults(vehicles) {
  const results = $('compare-results');
  if (!vehicles.every(Boolean)) {
    results.innerHTML = '<p class="empty">同じカテゴリーから異なる2台を選択してください。</p>';
    return;
  }

  const [a, b] = vehicles;
  const series = vehicles.map(vehicle => performanceFields.map(([key]) => vehicle.car?.performance?.[key] ?? 0));
  const performanceRows = performanceFields.map(([, label], i) => `<tr>
    <th scope="row">${label}</th><td>${compareRating(series[0][i])}</td><td>${compareRating(series[1][i])}</td>
  </tr>`).join('');
  results.innerHTML = `<div class="compare-pair">${vehicles.map(compareSummary).join('')}</div>
    <section class="card detail-section">
      <h3>個人性能評価</h3>
      <div class="compare-performance">
        <figure class="radar">
          <svg viewBox="0 0 300 202" role="img" aria-label="車両 A と車両 B の個人性能評価">
            ${radarAxes()}${radarSeries(series[0])}${radarSeries(series[1], 'radar-b')}
          </svg>
          <figcaption><span class="compare-a">● A ${esc(a.name)}</span> ／ <span class="compare-b">● B ${esc(b.name)}</span></figcaption>
        </figure>
        <table class="compare-table"><thead><tr>
          <th scope="col">評価項目</th><th scope="col">A</th><th scope="col">B</th>
        </tr></thead><tbody>${performanceRows}</tbody></table>
      </div>
    </section>
    <section class="card detail-section"><h3>最高速比較</h3>${speedComparison(a, b)}</section>
    <section class="card detail-section"><h3>走行タイム比較</h3>${timeComparison(vehicles)}</section>`;
  const condition = $('compare-condition');
  if (condition) condition.onchange = event => {
    compareCondition = event.target.value;
    renderComparisonResults(vehicles);
    $('compare-condition').focus({preventScroll: true});
  };
}

function renderCompare(focusId) {
  const vehicles = comparisonVehicles().filter(vehicle => vehicle.category === compareCategory)
    .sort((a, b) => compareNames(a.label, b.label));
  const selected = compareChoices.map(choice =>
    vehicles.find(vehicle => vehicle.choice === choice) ?? vehicles.find(vehicle => vehicle.model === choice));
  compareChoices = selected.map(vehicle => vehicle?.choice ?? '');
  const select = (index, name) => `<label>${name}<select id="compare-car-${index}" ${vehicles.length ? '' : 'disabled'}>
    <option value="">選択してください</option>
    ${vehicles.map(vehicle => {
      const unavailable = vehicle.model === selected[1 - index]?.model;
      return `<option value="${esc(vehicle.choice)}"${unavailable ? ' disabled' : ''}${vehicle === selected[index] ? ' selected' : ''}>${esc(vehicle.label)}</option>`;
    }).join('')}
  </select></label>`;

  $('main').innerHTML = `<h2>車両比較</h2>
    <div class="formgrid compare-selectors">
      <label>カテゴリー<select id="compare-category"><option value="">選択してください</option>${options(categories, compareCategory)}</select></label>
      ${select(0, '車両 A')}${select(1, '車両 B')}
    </div>
    <p id="compare-notice" class="muted" role="status">${esc(compareNotice)}</p>
    <div id="compare-results"></div>`;
  $('compare-category').onchange = event => {
    compareCategory = event.target.value;
    compareChoices = ['', ''];
    compareNotice = '';
    compareCondition = '';
    renderCompare('compare-category');
  };
  for (const index of [0, 1]) {
    $('compare-car-' + index).onchange = event => {
      compareChoices[index] = event.target.value;
      compareCondition = '';
      compareNotice = '';
      renderCompare('compare-car-' + index);
    };
  }
  renderComparisonResults(selected);
  if (focusId) $(focusId).focus({preventScroll: true});
}
