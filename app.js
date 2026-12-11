'use strict';

const $ = id => document.getElementById(id);
const esc = value => String(value ?? '').replace(/[&<>"']/g, char =>
  ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[char]));
const uid = () => crypto.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
const today = () => new Date().toLocaleDateString('sv-SE');
const tabs = [['meta', 'メタ車両'], ['compare', '車両比較'], ['mine', 'マイメタ'], ['runs', '走行記録'], ['backup', 'バックアップ']];

let data = emptyPersonal();
let imageBlobs = new Map();
const photoUrls = new Map();
let vehicleChoice = null;
let listScroll = 0;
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
let vehicleDraft;
let dialogDraft;

function formDraft(form, hasExtraChanges = () => false) {
  const values = () => JSON.stringify([...new FormData(form)]);
  const original = values();
  return () => form.isConnected && (hasExtraChanges() || values() !== original);
}

function beforeLeaving(event) {
  event.preventDefault();
  event.returnValue = true;
}

function updateUnloadWarning() {
  if (vehicleDraft?.() || dialogDraft?.()) window.addEventListener('beforeunload', beforeLeaving);
  else window.removeEventListener('beforeunload', beforeLeaving);
}

function confirmLeaving(draft) {
  return !draft?.() || confirm('未保存の変更があります。変更を破棄して移動しますか？');
}

async function loadPersonal() {
  try {
    const snapshot = await loadPersonalSnapshot();
    data = snapshot.data;
    setImages(snapshot.images);
    storageStatus = '';
  } catch {
    try { data = readLegacyPersonal(); } catch {}
    storageStatus = '端末内の保存領域を開けませんでした。保存済みのデータは保持されています。';
  }
}

function setImages(images) {
  for (const url of photoUrls.values()) URL.revokeObjectURL(url);
  photoUrls.clear();
  imageBlobs = images;
}

async function savePersonal(update) {
  try {
    const changes = await updatePersonalData(update);
    if (!changes) return false;
    data = changes.data;
    if (changes.photo) {
      const {id, blob} = changes.photo;
      if (photoUrls.has(id)) URL.revokeObjectURL(photoUrls.get(id));
      photoUrls.delete(id);
      if (blob) imageBlobs.set(id, blob);
      else imageBlobs.delete(id);
    }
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
  if (page === 'compare') renderCompare();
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
  ${assessments.length ? `<ul class="assessments">${assessments.join('')}</ul>` : '<p class="muted">確認済みの評価はありません。</p>'}`;
}

function renderCard(group, counts) {
  const {shared, profiles} = group;
  const target = profiles.length ? personalChoice(profiles[0].id) : sharedChoice(shared.id);
  const count = profiles.reduce((total, car) => total + (counts.get(car.id) || 0), 0);
  const rating = bestRating(group);
  const feature = shared?.feature || shared?.use;
  const pictured = profiles.find(car => imageBlobs.has(car.id));
  return `<article class="card vehicle-card" data-vehicle="${esc(target)}">
    ${vehiclePhoto(pictured?.id, shared)}
    <div class="vehicle-labels"><span class="muted">${esc(shownCategory(group))}</span>${badge(metaClass(group))}${shared?.provisional ? '<small>暫定</small>' : ''}</div>
    <h3>${esc(shownName(group))}</h3>
    ${feature ? `<p class="vehicle-feature muted">${esc(feature)}</p>` : ''}
    <p class="vehicle-stats">個人評価 ${rating ? `${rating}/5` : '未評価'}${profiles.length > 1 ? '（最高）' : ''} ／ 走行 ${count} 件</p>
    <div class="row vehicle-actions">
      <button class="details-trigger" data-act="editcar" data-id="${esc(target)}" aria-label="${esc(shownName(group))}の詳細・編集">詳細・編集</button>
      <button data-act="addrun" data-id="${esc(target)}">＋ 走行記録</button>
      <button class="card-compare" data-act="compare" data-id="${esc(target)}" aria-label="${esc(shownName(group))}を比較に追加">比較に追加</button>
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
    <div class="toolbar meta-toolbar" aria-label="車両一覧の絞り込み">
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
  $('cat').onchange = event => {
    category = event.target.value;
    renderCards();
    window.scrollTo(0, 0);
  };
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

function runCards(runs) {
  return [...runs].reverse().map(run => `<article class="card">
    <span class="tag">${esc(run.cat)} / ${esc(run.date)}</span>
    <h3>${esc(carForRun(run)?.name || '不明')}</h3>
    <div class="stat">${time(run.seconds)}</div>
    <p>${esc(run.course)} / ${run.laps}周 / ${esc(run.trans)}</p>
    <p class="muted">${esc(run.setup)}<br>${esc(run.note)}</p>
    <button class="danger" data-act="delrun" data-id="${esc(run.id)}">削除</button>
  </article>`).join('') || '<div class="empty">まだ記録がありません。</div>';
}

function renderRuns() {
  $('main').innerHTML = `<h2>走行記録</h2><small>走行履歴を蓄積</small>
    <div class="toolbar"><button class="primary" data-act="addrun">＋ 記録追加</button></div>
    <div class="cards">${runCards(data.runs)}</div>`;
}

function renderBackup() {
  $('main').innerHTML = `<h2>バックアップ</h2>
    <p>個人の車両情報、走行履歴、評価、最高速、車両画像を JSON ファイルに書き出せます。旧バージョンのファイルも復元できます。</p>
    <div class="card"><p>個人の車両データ ${data.cars.length} 件 / 走行記録 ${data.runs.length} 件 / 画像 ${imageBlobs.size} 件</p>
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
    const input = event.target;
    const buttons = [...input.parentElement.querySelectorAll('button')];
    buttons.forEach(button => { button.disabled = true; });
    try {
      let restored;
      try {
        restored = await decodePersonalBackup(await file.text());
      } catch {
        alert('有効なバックアップファイルではありません。');
        return;
      }
      if (!confirm('現在の個人データと画像を、バックアップの内容で置き換えますか？')) return;
      await restorePersonalData(restored);
      data = restored.data;
      setImages(restored.images);
      storageStatus = '';
      if (page === 'vehicle' && vehicleDraft?.()) refreshVehicleHistory();
      else render();
    } catch {
      alert('復元できませんでした。以前のデータは保持されています。');
    } finally {
      buttons.forEach(button => { button.disabled = false; });
    }
  };
}

function render() {
  vehicleDraft = undefined;
  updateUnloadWarning();
  clearPhotoPreview();
  $('nav').innerHTML = tabs.map(([id, label]) =>
    `<button class="${page === id || (page === 'vehicle' && id === 'meta') ? 'active' : ''}" data-page="${id}">${label}</button>`).join('');
  if (page === 'meta') renderMeta();
  if (page === 'mine') renderMine();
  if (page === 'runs') renderRuns();
  if (page === 'backup') renderBackup();
  if (page === 'vehicle') renderVehicle();
  if (page === 'compare') renderCompare();
  if (storageStatus) $('main').insertAdjacentHTML('afterbegin', `<p role="alert">${esc(storageStatus)}</p>`);
}

function modal(title, content, submit) {
  const dialog = $('dlg');
  dialog.innerHTML = `<h3>${title}</h3><form id="edit">${content}
    <div class="row modal-actions">
      <button type="submit" class="primary">保存</button>
      <button type="button" id="cancel">キャンセル</button>
    </div></form>`;

  const form = $('edit');
  const submitButton = form.querySelector('[type="submit"]');
  dialogDraft = formDraft(form);
  form.addEventListener('input', updateUnloadWarning);
  form.addEventListener('change', updateUnloadWarning);
  const resetDraft = () => {
    dialogDraft = undefined;
    updateUnloadWarning();
  };
  const close = () => {
    if (submitButton.disabled || !confirmLeaving(dialogDraft)) return;
    resetDraft();
    dialog.close();
  };
  $('cancel').onclick = close;
  dialog.oncancel = event => {
    event.preventDefault();
    close();
  };
  form.onsubmit = async event => {
    event.preventDefault();
    submitButton.disabled = true;
    form.inert = true;
    try {
      if (await submit(Object.fromEntries(new FormData(form)))) {
        resetDraft();
        dialog.close();
        if (page === 'vehicle') refreshVehicleHistory();
        else render();
      }
    } finally {
      form.inert = false;
      submitButton.disabled = false;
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

function addRun(choice) {
  const choices = buildFleet(catalog, data.cars).flatMap(group => group.profiles.length
    ? group.profiles.map((car, index) => [personalChoice(car.id), profileName(car, index, group), car.cat])
    : [[sharedChoice(group.shared.id), group.shared.name, group.shared.category]]);
  if (!choices.length) {
    alert('先に車両を登録してください');
    return;
  }
  const last = data.runs.at(-1);
  const runTransmissions = [...new Set(['AT', 'MT', 'その他', ...(last?.trans ? [last.trans] : [])])];
  modal('走行記録を追加', `
    ${last ? '<button type="button" id="reuse-run">前回の走行条件を使う</button>' : ''}
    <label>車両<select name="car">${choices.map(([id, name, cat]) =>
      `<option value="${esc(id)}" ${choice === id ? 'selected' : ''}>${esc(name)} / ${esc(cat)}</option>`).join('')}</select></label>
    <label>コース名<input name="course" required placeholder="例：テストコース A"></label>
    <div class="formgrid">
      <label>分<input name="min" type="number" min="0" max="999" value="0" required></label>
      <label>秒（小数可）<input name="sec" type="number" min="0" max="59.999" step="0.001" required placeholder="42.123"></label>
      <label>周回数<input name="laps" type="number" min="1" value="1" required></label>
      <label>変速方式<select name="trans">${options(runTransmissions, 'AT')}</select></label>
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
      const cars = car ? current.cars : [...current.cars, vehicle];
      return {data: {...current, cars, runs: [...current.runs, run]}};
    });
  });
  if (last) $('reuse-run').onclick = () => {
    const fields = $('edit').elements;
    fields.course.value = last.course;
    fields.laps.value = last.laps;
    if (last.trans) fields.trans.value = last.trans;
    fields.setup.value = last.setup;
    updateUnloadWarning();
  };
}

async function exportBackup(button) {
  button.disabled = true;
  try {
    const contents = await encodePersonalBackup();
    const url = URL.createObjectURL(new Blob([contents], {type: 'application/json'}));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'tcmf-meta-backup-' + today() + '.json';
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  } catch {
    alert('バックアップを書き出せませんでした。保存済みのデータは保持されています。');
  } finally {
    button.disabled = false;
  }
}

document.body.addEventListener('click', async event => {
  const button = event.target.closest('button');
  if (!button) {
    const card = event.target.closest('[data-vehicle]');
    if (card) openVehicle(card.dataset.vehicle);
    return;
  }
  if (button.dataset.page) {
    if (!confirmLeaving(vehicleDraft)) return;
    page = button.dataset.page;
    if (page === 'compare' && !compareCategory && category !== 'すべて') compareCategory = category;
    render();
    window.scrollTo(0, 0);
    return;
  }
  const {id, act} = button.dataset;
  switch (act) {
    case 'addcar': openVehicle(null); break;
    case 'editcar': openVehicle(id); break;
    case 'back-to-cars': closeVehicle(); break;
    case 'addrun': addRun(id); break;
    case 'compare': addToComparison(id); break;
    case 'delrun':
      if (confirm('この走行記録を削除しますか？') &&
          await savePersonal(current => ({data: {...current, runs: current.runs.filter(run => run.id !== id)}}))) {
        if (page === 'vehicle') refreshVehicleHistory();
        else render();
      }
      break;
    case 'export': exportBackup(button); break;
    case 'import': $('file').click(); break;
    case 'refresh': refreshCatalog(); break;
  }
});

async function start() {
  $('main').textContent = '端末内データを読み込み中…';
  await loadPersonal();
  render();
  refreshCatalog();
}

start();
