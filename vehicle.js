'use strict';

let previewUrl;

function clearPhotoPreview() {
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = undefined;
}

function photoMarkup(url, alt) {
  if (url) return `<img src="${esc(url)}" alt="${esc(alt)}" decoding="async">`;
  return `<svg class="vehicle-icon" viewBox="0 0 48 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M6 25v-8l5-3 6-7h14l6 7 5 3v8H6Z M11 14h26 M12 20h5 M31 20h5 M9 25v3h6v-3 M33 25v3h6v-3"/>
  </svg>`;
}

function vehiclePhoto(id, shared, detail = false) {
  let url = shared?.image?.path;
  const personal = imageBlobs.get(id);
  if (personal) {
    if (!photoUrls.has(id)) photoUrls.set(id, URL.createObjectURL(personal));
    url = photoUrls.get(id);
  }
  return `<div class="vehicle-photo${detail ? ' detail-photo' : ''}">${photoMarkup(url, detail && url ? '車両画像' : '')}</div>`;
}

function openVehicle(choice) {
  listScroll = window.scrollY;
  vehicleChoice = choice;
  page = 'vehicle';
  render();
  window.scrollTo(0, 0);
  $('vehicle-title')?.focus({preventScroll: true});
}

function closeVehicle() {
  const selected = vehicleChoice;
  page = 'meta';
  render();
  const trigger = [...document.querySelectorAll('.details-trigger')].find(button => button.dataset.id === selected);
  trigger?.focus({preventScroll: true});
  window.scrollTo(0, listScroll);
}

function ratingOptions(rating) {
  return `<option value="0"${rating ? '' : ' selected'}>0（未評価）</option>` + [1, 2, 3, 4, 5].map(value =>
    `<option value="${value}"${value === rating ? ' selected' : ''}>${value}</option>`).join('');
}

function axisPoint(axis, radius) {
  const angle = axis * Math.PI / 3;
  return [150 + Math.sin(angle) * radius, 101 - Math.cos(angle) * radius].map(value => value.toFixed(2));
}

function chartMarkup() {
  const rings = [1, 2, 3, 4, 5].map(level => {
    const points = performanceFields.map((_, i) => axisPoint(i, 13 * level).join(',')).join(' ');
    return `<polygon class="radar-guide" points="${points}"/>`;
  }).join('');
  const axes = performanceFields.map(([, label], index) => {
    const [x, y] = axisPoint(index, 65);
    const [lx, ly] = axisPoint(index, 85);
    const anchor = index % 3 === 0 ? 'middle' : index < 3 ? 'start' : 'end';
    return `<line class="radar-guide" x1="150" y1="101" x2="${x}" y2="${y}"/>
      <text x="${lx}" y="${ly}" text-anchor="${anchor}" dominant-baseline="middle">${label}</text>`;
  }).join('');
  return `<figure class="radar">
    <svg viewBox="0 0 300 202" role="img" aria-label="個人性能評価のレーダーチャート" id="radar-chart">
      ${rings}${axes}<polygon id="radar-values" class="radar-values"/>
      <g id="radar-points"></g>
    </svg>
    <figcaption>性能評価の平均 <output id="performance-average" aria-live="polite"></output></figcaption>
  </figure>`;
}

function updateRadar(form) {
  const values = performanceFields.map(([key]) => Number(form.elements['perf-' + key].value));
  const positions = values.map((rating, index) => axisPoint(index, rating * 13));
  const evaluated = values.filter(Boolean);
  $('radar-values').setAttribute('points', positions.map(point => point.join(',')).join(' '));
  $('radar-points').innerHTML = positions.map(([x, y], index) =>
    values[index] ? `<circle cx="${x}" cy="${y}" r="3.7"/>` : '').join('');
  $('radar-chart').setAttribute('aria-label', '個人性能評価 ' + performanceFields
    .map(([, label], index) => label + ' ' + (values[index] || '未評価')).join('、'));
  $('performance-average').textContent = evaluated.length
    ? (evaluated.reduce((sum, value) => sum + value, 0) / evaluated.length).toFixed(2) + ' / 5'
    : '未評価';
}

function speedInputs(car) {
  return speedFields.map(([key, title]) => {
    const entry = car.speeds?.[key];
    return `<fieldset class="speed-fields">
      <legend>${title}</legend>
      <label>速度（km/h）<input name="${key}-kmh" type="number" min="0" step="any" inputmode="decimal" value="${esc(entry?.kmh)}"></label>
      <label>変速方式<select name="${key}-transmission">
        <option value="">未設定</option>${options(transmissions.slice(1), entry?.transmission)}
      </select></label>
      <label>計測日<input name="${key}-date" type="date" value="${esc(entry?.date)}"></label>
      <label>計測条件<input name="${key}-conditions" value="${esc(entry?.conditions)}"></label>
      <label class="full-width">メモ<textarea name="${key}-note" rows="2">${esc(entry?.note)}</textarea></label>
    </fieldset>`;
  }).join('');
}

function vehicleHistory(group) {
  const ids = new Set(group?.profiles.map(car => car.id));
  return runCards(data.runs.filter(run => ids.has(run.car)));
}

function refreshVehicleHistory() {
  const {group, car, shared} = vehicleChoice ? resolveChoice(vehicleChoice, data) : {};
  if (!$('vehicle-history')) return;
  $('vehicle-history').innerHTML = vehicleHistory(group);
  if ($('vehicle-add-run') && (car || shared)) {
    $('vehicle-add-run').dataset.id = car ? personalChoice(car.id) : sharedChoice(shared.id);
  }
}

function renderVehicle() {
  const choice = vehicleChoice;
  const {shared, group, car} = choice ? resolveChoice(choice, data) : {};
  const base = car ?? (shared ? profileForShared(shared, data) :
    newProfile('', category === 'すべて' ? 'Hypercar' : category));
  const types = [...new Set(['', ...classifications, '未確認', 'その他', base.type])];
  const title = shared?.name || car?.name || '車両登録';
  $('main').innerHTML = `<div class="detail-bar row">
      <button type="button" data-act="back-to-cars">‹ 車両一覧</button>
      <span id="vehicle-save-status" role="status"></span>
      <button class="primary" type="submit" form="vehicle-form" id="save-vehicle">保存</button>
    </div>
    <div class="vehicle-heading">
      <div>
        <h2 id="vehicle-title" tabindex="-1">${esc(title)}</h2>
        ${choice ? `<p>${esc(group ? shownCategory(group) : base.cat)} ／ 共通メタ評価 ${badge(group ? metaClass(group) : 'UNVERIFIED')}</p>` : ''}
        ${choice ? `<button type="button" data-act="addrun" data-id="${esc(choice)}" id="vehicle-add-run">＋ 走行記録</button>` : ''}
      </div>
      <div class="vehicle-media">
        ${vehiclePhoto(car?.id, shared, true)}
        <small id="photo-credit"${!shared?.image || imageBlobs.has(car?.id) ? ' hidden' : ''}>${esc(shared?.image?.credit)}</small>
        <div class="row photo-actions">
          <label class="file-label" for="vehicle-image">画像を登録・変更</label>
          <input type="file" id="vehicle-image" accept="image/*" class="visually-hidden">
          <button type="button" id="delete-image"${!imageBlobs.has(car?.id) ? ' hidden' : ''}>個人画像を削除</button>
        </div>
        <small id="photo-status" role="status"></small>
      </div>
    </div>
    ${group?.profiles.length > 1 ? `<label>個人の登録を選択<select id="personal-profile">
      ${group.profiles.map((profile, index) => `<option value="${esc(personalChoice(profile.id))}" ${profile.id === base.id ? 'selected' : ''}>${esc(profileName(profile, index, group))}</option>`).join('')}
    </select></label>` : ''}
    <form id="vehicle-form">
      <section class="card detail-section">
        <h3>個人の車両情報</h3>
        <div class="formgrid">
          <label>${shared ? '記録用の車両名' : '車両名'}<input name="name" required value="${esc(base.name)}"></label>
          <label>${shared ? '記録用のカテゴリー' : 'カテゴリー'}<select name="cat">${options(categories, base.cat)}</select></label>
          <label>所有状況<select name="ownership">${options(ownershipOptions, base.ownership || '未設定')}</select></label>
          <label>個人総合評価<select name="rating">${ratingOptions(base.rating)}</select></label>
          <label>個人のメタ分類<select name="type">${types.map(type => `<option value="${esc(type)}" ${type === base.type ? 'selected' : ''}>${esc(type || '未設定')}</option>`).join('')}</select></label>
          <label>個人の情報確認日<input name="date" type="date" value="${esc(base.date)}"></label>
        </div>
        <label>個人の出典（URLまたはメモ）<input name="source" value="${esc(base.source)}"></label>
        <label>使用感・セッティング<textarea name="note">${esc(base.note)}</textarea></label>
      </section>
      <section class="card detail-section">
        <h3>個人性能評価</h3>
        <div class="performance-layout">
          ${chartMarkup()}
          <div class="performance-controls">
            ${performanceFields.map(([key, label]) => `<label>${label}
              <select name="perf-${key}" data-performance>${ratingOptions(base.performance?.[key])}</select></label>`).join('')}
          </div>
        </div>
      </section>
      <section class="card detail-section">
        <h3>最高速記録</h3>
        <div class="speed-grid">${speedInputs(base)}</div>
      </section>
    </form>
    <section class="card detail-section">
      <h3>情報源ごとの評価</h3>
      ${catalogDetails(shared)}
    </section>
    <section class="detail-section">
      <h3>走行履歴</h3>
      <div class="cards" id="vehicle-history">${vehicleHistory(group)}</div>
    </section>`;

  const picker = $('personal-profile');
  if (picker) picker.onchange = event => {
    vehicleChoice = event.target.value;
    render();
  };

  const form = $('vehicle-form');
  const save = $('save-vehicle');
  let photoChange;
  let processing = false;
  let saving = false;
  form.addEventListener('input', event => {
    $('vehicle-save-status').textContent = '未保存';
    if (event.target.hasAttribute('data-performance')) updateRadar(form);
  });
  updateRadar(form);

  function preview(blob) {
    clearPhotoPreview();
    if (blob) previewUrl = URL.createObjectURL(blob);
    document.querySelector('.detail-photo').innerHTML = photoMarkup(previewUrl || shared?.image?.path, '車両画像');
    $('photo-credit').hidden = Boolean(blob) || !shared?.image;
    $('delete-image').hidden = !blob;
  }

  $('vehicle-image').onchange = async event => {
    const input = event.target;
    const file = input.files[0];
    input.value = '';
    if (!file || processing || saving) return;
    const status = $('photo-status');
    processing = true;
    input.disabled = true;
    $('delete-image').disabled = true;
    save.disabled = true;
    status.textContent = '写真を縮小しています…';
    try {
      const blob = await compressPhoto(file);
      if (!form.isConnected) return;
      photoChange = blob;
      preview(blob);
      $('vehicle-save-status').textContent = '未保存';
      status.textContent = '画像を保存するには「保存」を押してください。';
    } catch {
      status.textContent = '写真を読み込めませんでした。端末で開ける40 MB以下の画像を選択してください。';
    } finally {
      processing = false;
      input.disabled = false;
      if (form.isConnected) $('delete-image').disabled = false;
      save.disabled = false;
    }
  };

  $('delete-image').onclick = () => {
    if (processing || saving) return;
    photoChange = null;
    preview(null);
    $('vehicle-save-status').textContent = '未保存';
    $('photo-status').textContent = '「保存」を押すと個人画像を削除します。';
  };

  form.onsubmit = async event => {
    event.preventDefault();
    if (processing || saving) return;
    const values = Object.fromEntries(new FormData(form));
    const speeds = Object.fromEntries(speedFields.map(([key]) => [key, {
      kmh: values[key + '-kmh'] === '' ? null : Number(values[key + '-kmh']),
      conditions: values[key + '-conditions'], transmission: values[key + '-transmission'],
      date: values[key + '-date'], note: values[key + '-note']
    }]));
    if (Object.values(speeds).some(entry => entry.kmh !== null && (!Number.isFinite(entry.kmh) || entry.kmh <= 0))) {
      alert('最高速は正の数を入力するか、空欄にしてください。');
      return;
    }

    saving = true;
    save.disabled = true;
    let id;
    const saved = await savePersonal(current => {
      const latest = choice ? resolveChoice(choice, current) : {};
      if (choice && !latest.car && !latest.shared) {
        alert('この車両を読み込めませんでした。車両一覧から開き直してください。');
        return null;
      }
      const original = latest.car ?? (latest.shared ? profileForShared(latest.shared, current) : base);
      const name = values.name.trim();
      if (!name) return null;
      const key = vehicleKey(name, values.cat);
      const duplicate = catalogIdentities(catalog, catalog.identities).get(key);
      if ((!choice || key !== vehicleKey(original.name, original.cat)) &&
          ((duplicate && duplicate !== latest.shared?.id && catalog.vehicles.some(vehicle => vehicle.id === duplicate))
          || current.cars.some(profile => profile.id !== original.id && vehicleKey(profile.name, profile.cat) === key))) {
        alert('同じカテゴリーに登録済みの車両です。');
        return null;
      }

      id = original.id;
      const item = {
        ...original, name, cat: values.cat, ownership: values.ownership, rating: Number(values.rating),
        type: values.type, source: values.source, date: values.date, note: values.note, speeds,
        performance: Object.fromEntries(performanceFields.map(([key]) => [key, Number(values['perf-' + key])]))
      };
      if (latest.shared) item.catalogId = latest.shared.id;
      else if (key !== vehicleKey(original.name, original.cat)) delete item.catalogId;
      const cars = latest.car ? current.cars.map(profile => profile.id === id ? item : profile) : [...current.cars, item];
      return {
        data: {...current, cars},
        photo: photoChange === undefined ? undefined : {id, blob: photoChange}
      };
    });
    saving = false;
    save.disabled = false;
    if (saved && form.isConnected) {
      vehicleChoice = personalChoice(id);
      render();
      $('vehicle-save-status').textContent = '保存済み';
    }
  };
}
