'use strict';

const mineModes = [
  {id: 'best', label: 'ベストタイム順', time: true, digits: 3},
  {id: 'average', label: '平均タイム順', time: true, digits: 3},
  {id: 'deviation', label: 'タイムの安定性順', time: true, digits: 3},
  {id: 'rating', label: '個人総合評価順', digits: 0},
  {id: 'performance', label: '6項目の個人性能評価平均順', digits: 2},
  {id: 'type', label: '個人メタ分類順', digits: 0}
];
const mine = {
  mode: 'best', category: 'すべて', ownership: 'すべて', shared: 'すべて', personal: 'すべて',
  verified: 'すべて', condition: '', baseline: ''
};
const rankedPersonalTypes = classifications.slice(0, 4);
const mineMode = () => mineModes.find(mode => mode.id === mine.mode);
const personalType = car => car.type || '未設定';

function mineRuns(timeMode) {
  if (timeMode && !mine.condition) return [];
  return data.runs.filter(run => timeMode ? groupKey(run) === mine.condition : run.cat === mine.category);
}

function mineRows(mode) {
  const byCar = new Map();
  for (const run of mineRuns(mode.time)) {
    if (!byCar.has(run.car)) byCar.set(run.car, []);
    byCar.get(run.car).push(run.seconds);
  }
  const conditionCategory = mode.time && mine.condition ? JSON.parse(mine.condition)[1] : mine.category;
  const rows = [];
  for (const group of buildFleet(catalog, data.cars)) {
    for (const [index, car] of group.profiles.entries()) {
      const times = byCar.get(car.id) ?? [];
      const verified = times.length ? '検証済み' : '未検証';
      const shared = metaClass(group);
      const type = personalType(car);
      const ownership = car.ownership ?? '未設定';
      if (conditionCategory !== 'すべて' && car.cat !== conditionCategory && !(mode.time && times.length)) continue;
      if ((mine.ownership !== 'すべて' && mine.ownership !== ownership)
          || (mine.shared !== 'すべて' && mine.shared !== shared)
          || (mine.personal !== 'すべて' && mine.personal !== type)
          || (mine.verified !== 'すべて' && mine.verified !== verified)) continue;

      const stats = mode.time ? timeStats(times) : null;
      const performance = performanceAverage(car.performance);
      const typeIndex = rankedPersonalTypes.indexOf(type);
      const value = {
        best: stats?.best,
        average: stats?.average,
        deviation: times.length >= 3 ? stats?.deviation : null,
        rating: car.rating || null,
        performance,
        type: typeIndex < 0 ? null : typeIndex
      }[mode.id];
      rows.push({
        car, label: profileName(car, index, group), ownership, shared, type, verified,
        count: times.length, stats, performance, key: value == null ? null : Number(value.toFixed(mode.digits))
      });
    }
  }
  return rows;
}

function rankingTable(rows, mode, baseline, ranked) {
  if (!rows.length) return '';
  const average = mode.id === 'average';
  const metric = average ? 'average' : 'best';
  const referenceTitle = average ? '平均差' : 'ベスト差';
  const timeHeaders = `<th scope="col">タイム統計</th><th scope="col">${referenceTitle}</th><th scope="col">記録</th>`;
  const scoreHeaders = '<th scope="col">総合評価</th><th scope="col">性能平均</th><th scope="col">個人メタ分類</th><th scope="col">記録</th>';
  let lastKey;
  let place;

  return `<div class="rank-scroll"><table class="ranking-table">
    <thead><tr><th scope="col">順位</th><th scope="col">車両</th>${mode.time ? timeHeaders : scoreHeaders}<th scope="col">操作</th></tr></thead>
    <tbody>${rows.map((row, index) => {
      if (ranked && row.key !== lastKey) place = index + 1;
      lastKey = row.key;
      const {car, stats, count} = row;
      const id = esc(personalChoice(car.id));
      const differential = stats && baseline?.stats
        ? (baseline.car.id === car.id ? '基準' : `${signed(stats[metric] - baseline.stats[metric], 3)} 秒`) : '—';
      const marked = key => mode.id === key ? ' class="rank-metric"' : '';
      const recorded = stats ? `<dl class="rank-times">
        <div${marked('best')}><dt>ベスト</dt><dd>${time(stats.best)}</dd></div>
        <div${marked('average')}><dt>平均</dt><dd>${time(stats.average)}</dd></div>
        <div><dt>ワースト</dt><dd>${time(stats.worst)}</dd></div>
        <div${marked('deviation')}><dt>標準偏差</dt><dd>${stats.deviation === null ? '—' : stats.deviation.toFixed(3) + ' 秒'}</dd></div>
      </dl>` : '記録なし';
      const shortage = !ranked && mode.id === 'deviation' && count > 0 ? '<small class="muted">記録不足</small>' : '';
      const reason = !ranked && mode.id === 'type' && !['未設定', '未確認', 'UNVERIFIED'].includes(row.type)
        ? '<small class="muted">順位対象外の分類</small>' : '';
      const metrics = mode.time
        ? `<td>${recorded}</td><td>${differential}</td><td>${count} 件${shortage}</td>`
        : `<td${marked('rating')}>${compareRating(car.rating)}</td>
          <td${marked('performance')}>${row.performance === null ? '未評価' : row.performance.toFixed(2) + ' / 5'}</td>
          <td${marked('type')}>${esc(row.type)}${reason}</td><td>${count} 件</td>`;
      return `<tr>
        <td class="rank-place">${ranked ? place : '—'}</td>
        <th scope="row" class="rank-car"><strong>${esc(row.label)}</strong>
          <small>${esc(row.ownership)} ／ ${esc(row.verified)}</small>
          <small>共通 ${badge(row.shared)}</small>
        </th>
        ${metrics}
        <td><div class="row rank-actions">
          <button data-act="editcar" data-id="${id}">詳細</button>
          <button data-act="addrun" data-id="${id}">記録追加</button>
          <button data-act="compare" data-id="${id}">比較</button>
        </div></td>
      </tr>`;
    }).join('')}</tbody>
  </table></div>`;
}

function renderMine(focusId) {
  const mode = mineMode();
  const carCategories = new Set(data.cars.map(car => car.cat));
  const categoryOptions = mode.time
    ? [...new Set(['すべて', ...categories, ...data.runs.map(run => run.cat).filter(Boolean)])] : categories;
  if (!categoryOptions.includes(mine.category)) {
    const previous = mine.condition && JSON.parse(mine.condition)[1];
    mine.category = categoryOptions.includes(previous) ? previous : (categories.find(cat => carCategories.has(cat)) ?? categories[0]);
  }

  if (mode.time) {
    const available = data.runs.filter(run => mine.category === 'すべて' || run.cat === mine.category);
    const conditions = [...new Set(available.map(groupKey))];
    if (!conditions.includes(mine.condition)) mine.condition = conditions[0] ?? '';
    $('main').innerHTML = mineFilters(mode, categoryOptions) + `<div class="formgrid rank-context">
      <label>走行条件<select id="mine-condition" ${conditions.length ? '' : 'disabled'}>
        ${conditions.length ? conditions.map(key => `<option value="${esc(key)}" ${key === mine.condition ? 'selected' : ''}>${esc(conditionLabel(key))}</option>`).join('')
          : '<option value="">記録なし</option>'}
      </select></label>
      <label>基準車両<select id="mine-baseline"></select></label>
    </div><div id="mine-results"></div>`;
  } else {
    $('main').innerHTML = mineFilters(mode, categoryOptions) + '<div id="mine-results"></div>';
  }

  const rows = mineRows(mode);
  const ranked = rows.filter(row => row.key !== null).sort((a, b) => {
    const direction = mode.time || mode.id === 'type' ? 1 : -1;
    return direction * (a.key - b.key) || compareNames(a.label, b.label);
  });
  const unranked = rows.filter(row => row.key === null).sort((a, b) => b.count - a.count || compareNames(a.label, b.label));
  const measured = [...ranked, ...unranked].filter(row => row.stats);
  const baseline = measured.find(row => row.car.id === mine.baseline) ?? measured[0];
  if (mode.time) {
    mine.baseline = baseline?.car.id ?? '';
    const field = $('mine-baseline');
    field.disabled = !measured.length;
    field.innerHTML = measured.length ? measured.map(row =>
      `<option value="${esc(row.car.id)}" ${row === baseline ? 'selected' : ''}>${esc(row.label)}</option>`).join('') : '<option value="">記録なし</option>';
  }

  const explanation = mode.time
    ? '検証済みは選択条件で記録あり。標準偏差は同一条件の全記録から計算（2件以上）。安定性の順位は3件以上。'
    : '検証済みは選択カテゴリーで記録あり。性能平均は入力済みの項目から計算します。';
  $('mine-results').innerHTML = `<p class="muted rank-explanation">${explanation}</p>
    ${rankingTable(ranked, mode, baseline, true) || '<p class="empty rank-empty">順位を表示できる車両がありません。</p>'}
    ${unranked.length ? `<details class="rank-unranked" ${ranked.length ? '' : 'open'}>
      <summary>順位対象外 ${unranked.length} 台</summary>${rankingTable(unranked, mode, baseline, false)}</details>` : ''}`;
  $('mine-controls').onchange = event => {
    const field = event.target.dataset.mine;
    if (field) {
      mine[field] = event.target.value;
      renderMine(event.target.id);
    }
  };
  for (const field of ['condition', 'baseline']) {
    const control = $('mine-' + field);
    if (control) control.onchange = event => {
      mine[field] = event.target.value;
      if (field === 'condition') mine.baseline = '';
      renderMine(event.target.id);
    };
  }
  if (focusId) $(focusId)?.focus({preventScroll: true});
}

function mineFilters(mode, categoryOptions) {
  const filter = (field, label, values) => `<label>${label}
    <select id="mine-${field}" data-mine="${field}">${options(values, mine[field])}</select></label>`;
  const personalTypes = [...new Set(['すべて', ...classifications, '未確認', '未設定', ...data.cars.map(personalType)])];
  if (!personalTypes.includes(mine.personal)) mine.personal = 'すべて';
  return `<h2>マイメタ</h2><div class="mine-controls" id="mine-controls">
    <label class="mine-mode">ランキング<select id="mine-mode" data-mine="mode">
      ${mineModes.map(item => `<option value="${item.id}" ${item === mode ? 'selected' : ''}>${item.label}</option>`).join('')}
    </select></label>
    ${filter('category', 'カテゴリー', categoryOptions)}
    ${filter('ownership', '所有状況', ['すべて', ...ownershipOptions])}
    ${filter('shared', '共通メタ分類', ['すべて', ...classifications])}
    ${filter('personal', '個人メタ分類', personalTypes)}
    ${filter('verified', '走行検証', ['すべて', '検証済み', '未検証'])}
  </div>`;
}
