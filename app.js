'use strict';

const $ = id => document.getElementById(id);
const esc = value => String(value ?? '').replace(/[&<>"']/g, char =>
  ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[char]));
const uid = () => crypto.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
const today = () => new Date().toLocaleDateString('sv-SE');
const tabs = [['meta', 'メタ車両'], ['mine', 'マイメタ'], ['runs', '走行記録'], ['backup', 'バックアップ']];

let data = emptyPersonal();
let catalog = readCatalog();
let page = 'meta';
let category = 'すべて';
let classification = 'すべて';
let search = '';
let sort = 'メタ分類順';
let comparison = '';
let catalogStatus = '';
let loadingCatalog = false;
let storageStatus = '';

function loadPersonal(migrate = false) {
  try {
    data = readPersonal();
    storageStatus = '';
  } catch {
    storageStatus = '端末内データを読み込めませんでした。元のデータは保持されています。';
    return;
  }
  if (migrate) {
    try {
      if (localStorage.getItem(personalKey) === null && localStorage.getItem(legacyKey) !== null) {
        writePersonal(data);
      }
    } catch {
      storageStatus = '旧データの移行を保存できませんでした。バックアップを書き出せます。';
    }
  }
}

function savePersonal(update, restored) {
  try {
    const next = restored ?? update(readPersonal());
    if (!next) return false;
    writePersonal(next);
    data = next;
    storageStatus = '';
    return true;
  } catch {
    alert('端末内データを保存できませんでした。以前のデータは保持されています。');
    return false;
  }
}

async function refreshCatalog() {
  if (loadingCatalog) return;
  loadingCatalog = true;
  catalogStatus = '共通データを取得中…';
  renderCatalogStatus();
  try {
    catalog = await fetchCatalog(catalog);
    catalogStatus = '';
  } catch {
    catalogStatus = catalog.vehicles.length
      ? '共通データを取得できませんでした。前回取得した情報を表示しています。'
      : '共通データを取得できませんでした。端末内の車両と記録は引き続き利用できます。';
  }
  loadingCatalog = false;
  if (page === 'meta') {
    renderCatalogStatus();
    renderCards();
  }
}

function options(values, current) {
  return values.map(value => `<option ${value === current ? 'selected' : ''}>${esc(value)}</option>`).join('');
}

function time(seconds) {
  const ms = Math.round(seconds * 1000);
  return `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}.${String(ms % 1000).padStart(3, '0')}`;
}

const shownName = ({shared, profiles}) => shared?.name ?? profiles[0].name;
const shownCategory = ({shared, profiles}) => shared?.category ?? profiles[0].cat;
const carForRun = run => data.cars.find(car => car.id === run.car);
const personalChoice = id => 'personal:' + id;
const sharedChoice = id => 'shared:' + id;

function profileName(car, index, group) {
  const label = group.profiles.length > 1 ? `登録 ${index + 1} · ` : '';
  return label + car.name;
}

const metaClass = group => group.shared?.classification ?? 'UNVERIFIED';
const bestRating = group => Math.max(0, ...group.profiles.map(car => car.rating));
const compareNames = new Intl.Collator('ja', {numeric: true, sensitivity: 'base'}).compare;
const tierStyle = ['meta', 'hunter', 'top', 'situational', 'unverified'];
const sortOptions = ['メタ分類順', '車両名順', '個人評価順'];

function badge(value) {
  return `<span class="meta-badge tier-${tierStyle[classifications.indexOf(value)]}">${esc(value)}</span>`;
}

function catalogDetails(shared) {
  if (!shared) return '<p class="muted">共通データ未収録</p>';
  const assessments = shared.assessments.map(item => {
    const source = catalog.sources[item.sourceId];
    const url = sourceUrl(source.url);
    return `<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(source.name)}</a>
      ${item.evaluator ? `<span> · ${esc(item.evaluator)}</span>` : ''}
      <div><strong>${esc(item.rating)}</strong>${item.use ? ` ／ ${esc(item.use)}` : ''}</div>
      ${item.listedName ? `<div class="muted">出典での表記：${esc(item.listedName)}</div>` : ''}
      <small>評価日 ${esc(item.ratedAt || '不明')}${item.listedAt ? ` ／ 一覧掲載日 ${esc(item.listedAt)}` : ''}
        ／ 確認日 ${esc(source.checkedAt || '不明')}</small>
    </li>`;
  });
  return `<dl class="meta-details">
    <dt>用途</dt><dd>${esc(shared.use || '—')}</dd>
    <dt>シーズン</dt><dd>${esc(shared.season || '—')}</dd>
    ${shared.feature ? `<dt>特徴</dt><dd>${esc(shared.feature)}</dd>` : ''}
  </dl>
  <h4>情報源ごとの評価</h4>
  ${assessments.length ? `<ul class="assessments">${assessments.join('')}</ul>` : '<p class="muted">確認済みの評価はありません。</p>'}`;
}

function renderCard(group, counts) {
  const {shared, profiles} = group;
  const target = profiles.length ? personalChoice(profiles[0].id) : sharedChoice(shared.id);
  const count = profiles.reduce((total, car) => total + (counts.get(car.id) || 0), 0);
  const rating = bestRating(group);
  const feature = shared?.feature || shared?.use || '特徴の記載なし';
  return `<article class="card vehicle-card">
    <div class="vehicle-labels"><span class="muted">${esc(shownCategory(group))}</span>${badge(metaClass(group))}${shared?.provisional ? '<small>暫定</small>' : ''}</div>
    <h3>${esc(shownName(group))}</h3>
    <p class="vehicle-feature muted">${esc(feature)}</p>
    <p class="vehicle-stats">個人評価 ${rating ? `${rating}/5` : '未評価'}${profiles.length > 1 ? '（最高）' : ''} ／ 走行 ${count} 件</p>
    <div class="row vehicle-actions">
      <button data-act="editcar" data-id="${esc(target)}">詳細・編集</button>
      <button data-act="addrun" data-id="${esc(target)}">＋ 走行記録</button>
    </div>
  </article>`;
}

function renderCards() {
  const query = search.trim().normalize('NFKC').replace(/\s+/g, ' ').toLowerCase();
  const list = buildFleet(catalog, data.cars).filter(group =>
    (category === 'すべて' || category === shownCategory(group))
    && (classification === 'すべて' || classification === metaClass(group))
    && [shownName(group), ...(group.shared?.aliases ?? []), ...group.profiles.map(car => car.name)].some(name =>
      name.normalize('NFKC').replace(/\s+/g, ' ').toLowerCase().includes(query)));
  list.sort((a, b) => {
    const byName = compareNames(shownName(a), shownName(b));
    if (sort === '個人評価順') return bestRating(b) - bestRating(a) || byName;
    if (sort === '車両名順') return byName;
    return classifications.indexOf(metaClass(a)) - classifications.indexOf(metaClass(b)) || byName;
  });
  const counts = new Map();
  for (const run of data.runs) counts.set(run.car, (counts.get(run.car) || 0) + 1);
  $('cards').innerHTML = list.map(group => renderCard(group, counts)).join('') || '<div class="empty">該当車両なし</div>';
}

function renderCatalogStatus() {
  if (!$('catalog-status')) return;
  $('catalog-status').textContent = catalogStatus;
  $('catalog-summary').textContent = `最終更新日 ${catalog.updatedAt || '—'} ／ 収録 ${catalog.vehicles.length} 台`;
  $('refresh-catalog').disabled = loadingCatalog;
}

function renderMeta() {
  $('main').innerHTML = `<h2>メタ車両</h2>
    <small>共通メタ評価はコミュニティ評価の集約です。共通分類は12月3日付の Steam ガイドを優先します。</small>
    <div class="toolbar meta-toolbar">
      <label>カテゴリー<select id="cat">${options(['すべて', ...categories], category)}</select></label>
      <label>メタ分類<select id="classification">${options(['すべて', ...classifications], classification)}</select></label>
      <label>並べ替え<select id="sort">${options(sortOptions, sort)}</select></label>
      <label>車両名<input id="search" placeholder="車両名を検索" value="${esc(search)}"></label>
      <button class="primary" data-act="addcar">＋ 車両登録</button>
    </div>
    <div class="catalog-controls row">
      <small id="catalog-summary"></small>
      <button id="refresh-catalog" data-act="refresh">共通データを更新</button>
      <small id="catalog-status" role="status"></small>
    </div>
    <div class="cards vehicle-grid" id="cards"></div>`;
  $('cat').onchange = event => { category = event.target.value; renderCards(); };
  $('classification').onchange = event => { classification = event.target.value; renderCards(); };
  $('sort').onchange = event => { sort = event.target.value; renderCards(); };
  $('search').oninput = event => { search = event.target.value; renderCards(); };
  renderCatalogStatus();
  renderCards();
}

const groupKey = run => JSON.stringify([run.course, run.cat, run.laps, run.trans, run.setup]);

function renderMine() {
  const groups = [...new Set(data.runs.map(groupKey))];
  if (!groups.includes(comparison)) comparison = groups[0] || '';
  const best = new Map();
  for (const run of data.runs) {
    if (groupKey(run) === comparison && (!best.has(run.car) || best.get(run.car).seconds > run.seconds)) {
      best.set(run.car, run);
    }
  }
  const sorted = [...best.values()].sort((a, b) => a.seconds - b.seconds);
  $('main').innerHTML = `<h2>マイメタ</h2><small>同じコース・クラス・周回数・変速方式・条件の自己ベスト比較</small>
    <div class="toolbar"><select id="course" aria-label="比較条件"><option value="">比較条件を選択</option>
      ${groups.map(group => `<option value="${esc(group)}" ${group === comparison ? 'selected' : ''}>${esc(JSON.parse(group).join(' / '))}</option>`).join('')}
    </select></div>
    <div class="cards">${sorted.map((run, index) => `<article class="card">
      <div class="tag">RANK ${String(index + 1).padStart(2, '0')}</div>
      <h3>${esc(carForRun(run)?.name || '不明')}</h3>
      <div class="stat">${time(run.seconds)}</div>
      <p class="muted">${index ? '+' + (run.seconds - sorted[0].seconds).toFixed(3) + ' 秒' : '基準タイム'} / ${esc(run.date)}</p>
    </article>`).join('') || '<div class="empty">走行記録を登録するとランキングが表示されます。</div>'}</div>`;
  $('course').onchange = event => { comparison = event.target.value; renderMine(); };
}

function renderRuns() {
  $('main').innerHTML = `<h2>走行記録</h2><small>上書きせず、走行履歴を蓄積</small>
    <div class="toolbar"><button class="primary" data-act="addrun">＋ 記録追加</button></div>
    <div class="cards">${[...data.runs].reverse().map(run => `<article class="card">
      <span class="tag">${esc(run.cat)} / ${esc(run.date)}</span>
      <h3>${esc(carForRun(run)?.name || '不明')}</h3>
      <div class="stat">${time(run.seconds)}</div>
      <p>${esc(run.course)} / ${run.laps}周 / ${esc(run.trans)}</p>
      <p class="muted">${esc(run.setup)}<br>${esc(run.note)}</p>
      <button class="danger" data-act="delrun" data-id="${esc(run.id)}">削除</button>
    </article>`).join('') || '<div class="empty">まだ記録がありません。</div>'}</div>`;
}

function renderBackup() {
  $('main').innerHTML = `<h2>バックアップ</h2>
    <p>このブラウザに保存された個人の車両情報と走行記録を JSON ファイルに書き出せます。旧バージョンで書き出したファイルも復元できます。</p>
    <div class="card"><p>個人の車両データ ${data.cars.length} 件 / 走行記録 ${data.runs.length} 件</p>
      <div class="row">
        <button class="primary" data-act="export">書き出し</button>
        <button data-act="import">復元</button>
        <input type="file" id="file" accept=".json,application/json" hidden>
      </div>
      <p class="muted">復元は現在の個人データを置き換えます。バックアップは公開リポジトリに置かないでください。</p>
    </div>`;
  $('file').onchange = async event => {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    let restored;
    try {
      restored = decodePersonal(JSON.parse(await file.text()));
    } catch {
      alert('有効なバックアップファイルではありません。');
      return;
    }
    if (confirm('現在の個人データを置き換えて復元しますか？') && savePersonal(null, restored)) render();
  };
}

function render() {
  $('nav').innerHTML = tabs.map(([id, label]) =>
    `<button class="${page === id ? 'active' : ''}" data-page="${id}">${label}</button>`).join('');
  if (page === 'meta') renderMeta();
  if (page === 'mine') renderMine();
  if (page === 'runs') renderRuns();
  if (page === 'backup') renderBackup();
  if (storageStatus) $('main').insertAdjacentHTML('afterbegin', `<p role="alert">${esc(storageStatus)}</p>`);
}

function modal(title, content, submit) {
  const dialog = $('dlg');
  dialog.innerHTML = `<h3>${title}</h3><form id="edit">${content}
    <div class="row modal-actions">
      <button type="submit" class="primary">保存</button>
      <button type="button" id="cancel">キャンセル</button>
    </div></form>`;
  $('cancel').onclick = () => dialog.close();
  $('edit').onsubmit = event => {
    event.preventDefault();
    if (submit(Object.fromEntries(new FormData(event.target)))) {
      dialog.close();
      render();
    }
  };
  dialog.showModal();
}

function newProfile(name, cat, id = uid()) {
  return {id, name, cat, type: '', source: '', date: '', rating: 0, note: ''};
}

function resolveChoice(choice, current) {
  const personal = current.cars.find(car => personalChoice(car.id) === choice);
  const group = buildFleet(catalog, current.cars).find(item =>
    (item.shared && sharedChoice(item.shared.id) === choice) || item.profiles.includes(personal));
  const shared = group?.shared;
  return {shared, group, car: personal ?? group?.profiles[0]};
}

function profileForShared(shared, current) {
  const id = current.cars.some(car => car.id === shared.id) ? uid() : shared.id;
  return {...newProfile(shared.name, shared.category, id), catalogId: shared.id};
}

function editCar(choice) {
  const selected = choice ? resolveChoice(choice, data) : {};
  if (choice && !selected.car && !selected.shared) return;
  const {shared, group} = selected;
  const base = selected.car ?? (shared ? profileForShared(shared, data) :
    newProfile('', category === 'すべて' ? 'Hypercar' : category));
  const types = [...new Set(['', ...classifications, '未確認', 'その他', base.type])];
  modal(choice ? '車両情報' : '車両登録', `
    ${shared ? `<p>${esc(shared.name)} ／ ${esc(shared.category)}<br>共通メタ評価 ${badge(shared.classification)}</p>
      ${catalogDetails(shared)}` : `<label>車両名<input name="name" required value="${esc(base.name)}"></label>
      <label>カテゴリー<select name="cat">${options(categories, base.cat)}</select></label>`}
    ${group?.profiles.length > 1 ? `<label>個人の登録を選択<select id="personal-profile">
      ${group.profiles.map((car, index) => `<option value="${esc(personalChoice(car.id))}" ${car.id === base.id ? 'selected' : ''}>${esc(profileName(car, index, group))}</option>`).join('')}
    </select></label>` : ''}
    <div class="formgrid">
      <label>個人のメタ分類<select name="type">${types.map(type => `<option value="${esc(type)}" ${type === base.type ? 'selected' : ''}>${esc(type || '未設定')}</option>`).join('')}</select></label>
      <label>個人評価（0=未評価）<select name="rating">${options(['0', '1', '2', '3', '4', '5'], String(base.rating))}</select></label>
    </div>
    <label>個人の情報確認日<input name="date" type="date" value="${esc(base.date)}"></label>
    <label>個人の出典（URLまたはメモ）<input name="source" value="${esc(base.source)}"></label>
    <label>使用感・セッティング<textarea name="note">${esc(base.note)}</textarea></label>`, values =>
    savePersonal(current => {
      const latest = choice ? resolveChoice(choice, current) : {};
      const original = latest.car ?? (shared ? profileForShared(shared, current) : base);
      const name = values.name?.trim() ?? original.name;
      const cat = values.cat ?? original.cat;
      if (!name) return false;

      const key = vehicleKey(name, cat);
      const duplicateId = catalogIdentities(catalog, catalog.identities).get(key);
      if (!shared && (!choice || key !== vehicleKey(original.name, original.cat)) &&
          (catalog.vehicles.some(car => car.id === duplicateId)
            || current.cars.some(car => car.id !== original.id && vehicleKey(car.name, car.cat) === key))) {
        alert('同じカテゴリーに登録済みの車両です。既存の車両から個人データを編集してください。');
        return false;
      }
      const item = {...original, ...values, name, cat, rating: Number(values.rating)};
      if (shared) item.catalogId = shared.id;
      else if (key !== vehicleKey(original.name, original.cat)) delete item.catalogId;
      const cars = latest.car ? current.cars.map(car => car.id === item.id ? item : car) : [...current.cars, item];
      return {...current, cars};
    }));
  const profilePicker = $('personal-profile');
  if (profilePicker) profilePicker.onchange = event => {
    $('dlg').close();
    editCar(event.target.value);
  };
}

function addRun(choice) {
  const choices = buildFleet(catalog, data.cars).flatMap(group => group.profiles.length
    ? group.profiles.map((car, index) => [personalChoice(car.id), profileName(car, index, group), car.cat])
    : [[sharedChoice(group.shared.id), group.shared.name, group.shared.category]]);
  if (!choices.length) {
    alert('先に車両を登録してください');
    return;
  }
  modal('走行記録を追加', `
    <label>車両<select name="car">${choices.map(([id, name, cat]) =>
      `<option value="${esc(id)}" ${choice === id ? 'selected' : ''}>${esc(name)} / ${esc(cat)}</option>`).join('')}</select></label>
    <label>コース名<input name="course" required placeholder="例：テストコース A"></label>
    <div class="formgrid">
      <label>分<input name="min" type="number" min="0" max="999" value="0" required></label>
      <label>秒（小数可）<input name="sec" type="number" min="0" max="59.999" step="0.001" required placeholder="42.123"></label>
      <label>周回数<input name="laps" type="number" min="1" value="1" required></label>
      <label>変速方式<select name="trans">${options(['AT', 'MT', 'その他'], 'AT')}</select></label>
      <label>日付<input type="date" name="date" required value="${today()}"></label>
    </div>
    <label>比較条件（パーツ・ニトロ・スリップなど）<input name="setup" required placeholder="例：最大強化 / スリップなし"></label>
    <label>使用感・メモ<textarea name="note"></textarea></label>`, values => {
    const seconds = Number(values.min) * 60 + Number(values.sec);
    if (seconds <= 0 || !values.course.trim() || !values.setup.trim()) {
      alert('コース名・比較条件・正のタイムを入力してください');
      return false;
    }
    return savePersonal(current => {
      const {shared, car} = resolveChoice(values.car, current);
      if (!car && !shared) {
        alert('選択した車両を利用できません。車両を選び直してください。');
        return false;
      }
      const vehicle = car ?? profileForShared(shared, current);
      const run = {
        id: uid(), car: vehicle.id, cat: vehicle.cat, seconds, laps: Number(values.laps),
        course: values.course.trim(), trans: values.trans, date: values.date,
        setup: values.setup.trim(), note: values.note
      };
      return {...current, cars: car ? current.cars : [...current.cars, vehicle], runs: [...current.runs, run]};
    });
  });
}

function exportBackup() {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'}));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'tcmf-meta-backup-' + today() + '.json';
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

document.body.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.page) {
    page = button.dataset.page;
    render();
    return;
  }
  const {id, act} = button.dataset;
  switch (act) {
    case 'addcar': editCar(); break;
    case 'editcar': editCar(id); break;
    case 'addrun': addRun(id); break;
    case 'delrun':
      if (confirm('この走行記録を削除しますか？') &&
          savePersonal(current => ({...current, runs: current.runs.filter(run => run.id !== id)}))) render();
      break;
    case 'export': exportBackup(); break;
    case 'import': $('file').click(); break;
    case 'refresh': refreshCatalog(); break;
  }
});

window.addEventListener('storage', event => {
  if ([null, legacyKey, personalKey].includes(event.key)) {
    loadPersonal();
    render();
  }
});

loadPersonal(true);
render();
refreshCatalog();
