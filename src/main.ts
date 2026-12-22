import './style.css';
import { RECALL_CATEGORIES, ACCIDENT_CATEGORIES, TROUBLE_CATEGORIES, ACTION_CATEGORIES, SUPPORT_CATEGORIES, KNOWLEDGE_CATEGORIES, ALERT_SOURCES, REGION_STATS, type CategoryItem } from './categories';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('#app が見つかりません');

const CONFIRMED = '確認日：2026-12-20／確認状態：公式情報で確認';

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = ''): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}
function link(url: string, text: string): HTMLAnchorElement {
  const a = el('a', 'chip', text);
  a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
  return a;
}

app.innerHTML = `
  <header class="site-header">
    <div class="site-header-inner">
      <a class="site-logo" href="#/">JAPAN CONSUMER INTELLIGENCE</a>
      <nav class="site-nav" aria-label="メインナビゲーション">
        <a href="#/">トップ</a>
        <a href="#/recalls">リコール検索</a>
        <a href="#/accidents">製品事故</a>
        <a href="#/troubles">消費者トラブル</a>
        <a href="#/actions">行政処分</a>
        <a href="#/support">相談窓口</a>
        <a href="#/alerts">注意喚起</a>
        <a href="#/knowledge">消費者向け知識</a>
        <a href="#/regions">地域別</a>
        <a href="#/data">実データ・統計</a>
        <a href="#/bookmarks">ブックマーク</a>
        <a href="#/ai">AI消費者相談</a>
        <a href="#/sources">データソース</a>
        <a href="#/about">運用方針</a>
      </nav>
    </div>
  </header>
  <main id="page-root" class="site-main"></main>
  <footer class="site-footer">
    <p>JAPAN CONSUMER INTELLIGENCE — 全国消費者保護・商品安全情報統合プラットフォーム</p>
    <p>開発・運用は完全無料です。出典・公表日・更新日・確認状態を表示します。困ったときは消費者ホットライン188へ。</p>
  </footer>`;
const rootElement = app.querySelector<HTMLElement>('#page-root');
if (!rootElement) throw new Error('#page-root が見つかりません');
const root: HTMLElement = rootElement;

function notice(): HTMLElement {
  return el('p', 'lead', '消費者の安全・権利保護・被害予防を最優先に、行政機関・公的機関の公開情報を中心に扱います。出典・公表日・更新日・確認状態を表示し、確認済み情報と未確認情報を区別します。事業者や商品を根拠なく危険と判断せず、AIの推測を事実として掲載しません。');
}
function hotline(): HTMLElement {
  const box = el('div', 'card notice');
  box.append(el('strong', '', '消費者トラブルで困ったら：消費者ホットライン 188（いやや）'),
    el('p', '', '最寄りの消費生活センターや消費生活相談窓口につながる全国共通の3桁番号です（相談は無料、ナビダイヤルの通話料がかかります）。緊急の被害や個別の法的判断が必要な場合は、相談窓口や専門家へご相談ください。本サイトは行政機関・弁護士・専門家の判断を代替しません。'),
    link('https://www.gov-online.go.jp/useful/article/201807/1.html', '出典：政府広報オンライン「消費者ホットライン188」'));
  return box;
}

function categoryCards(items: CategoryItem[]): HTMLElement {
  const grid = el('div', 'card-grid');
  for (const item of items) {
    const card = el('article', 'card');
    card.append(el('h3', '', item.name), el('p', '', item.summary),
      el('p', 'meta', `出典：${item.sourceName}／${CONFIRMED}`), link(item.sourceUrl, '公式ページを開く'));
    grid.append(card);
  }
  return grid;
}

function categoryPage(title: string, lead: string, items: CategoryItem[], placeholder: string, extra?: () => HTMLElement): void {
  const page = el('section', '');
  page.append(el('h1', '', title), notice(), el('p', '', lead));
  const search = el('input', 'input');
  search.type = 'search'; search.placeholder = placeholder; search.setAttribute('aria-label', `${title}を検索`);
  const holder = el('div', '');
  const draw = () => {
    const q = search.value.trim();
    const filtered = q ? items.filter((i) => `${i.name}${i.summary}${i.sourceName}`.includes(q)) : items;
    holder.replaceChildren(filtered.length ? categoryCards(filtered) : el('p', '', '該当するカテゴリがありません。'));
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, holder);
  if (extra) page.append(extra());
  root.replaceChildren(page);
}

// ---- 実データ ----
interface RecallRow { id: string; category: string; title: string; postedDate: string | null; actionStartDate: string | null; lists: string[]; url: string }
interface CarRecallRow { date: string; kind: string; maker: string; url: string }
interface CautionRow { date: string; fiscalYear: number; title: string; url: string }
interface EnforcementRow { date: string; category: string; title: string; url: string }
type CenterRow = [number, string, string, string, string | null, string, string | null, string | null, string | null, string | null, (string | null)[]];
type TokushohoRow = (string | null)[];

const cache = new Map<string, Promise<unknown>>();
function loadJson<T>(name: string): Promise<T> {
  let p = cache.get(name) as Promise<T> | undefined;
  if (!p) {
    p = fetch(`data/${name}`).then((r) => { if (!r.ok) throw new Error(name); return r.json() as Promise<T>; });
    cache.set(name, p);
  }
  return p;
}
async function loadRows<T>(names: string[]): Promise<{ meta: Record<string, unknown> | null; rows: T[] }> {
  const parts = await Promise.all(names.map((n) => loadJson<{ meta?: Record<string, unknown>; rows: T[] }>(n)));
  return { meta: parts[0]?.meta ?? null, rows: parts.flatMap((p) => p.rows) };
}
function metaLine(meta: Record<string, unknown> | null): HTMLElement {
  if (!meta) return el('p', 'meta', '出典情報：未取得（読み込みに失敗しました）');
  return el('p', 'meta', `${String(meta.source ?? '')}／取得日：${String(meta.fetchedAt ?? 'データなし')}／利用条件：${String(meta.license ?? 'データなし')}${meta.note ? `／注記：${String(meta.note)}` : ''}`);
}
function csvButton(filename: string, headers: string[], rows: string[][]): HTMLButtonElement {
  const btn = el('button', 'button secondary', '絞り込み結果を出典付きCSVで保存'); btn.type = 'button';
  btn.addEventListener('click', () => {
    const esc = (v: string) => `"${v.replaceAll('"', '""')}"`;
    const csv = '\uFEFF' + [headers, ...rows].map((r) => r.map(esc).join(',')).join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = filename; a.click(); URL.revokeObjectURL(a.href);
  });
  return btn;
}
function fmt(value: unknown): string {
  if (value === null || value === undefined || value === '') return 'データなし';
  return typeof value === 'number' ? value.toLocaleString('ja-JP') : String(value);
}

function dataTable(headers: string[], rows: (string | HTMLElement)[][]): HTMLElement {
  const wrap = el('div', 'table-wrap');
  const table = el('table', 'data-table');
  const thead = el('thead', ''); const htr = el('tr', '');
  for (const h of headers) htr.append(el('th', '', h));
  thead.append(htr);
  const tbody = el('tbody', '');
  for (const row of rows) {
    const tr = el('tr', '');
    for (const cell of row) {
      const td = el('td', '');
      if (typeof cell === 'string') td.textContent = cell; else td.append(cell);
      tr.append(td);
    }
    tbody.append(tr);
  }
  table.append(thead, tbody); wrap.append(table);
  return wrap;
}

interface Pager { holder: HTMLElement; setTotal: (n: number) => void; page: () => number }
function pager(onChange: () => void): Pager {
  const holder = el('div', 'row');
  let pageNo = 0; let total = 0; const size = 50;
  const label = el('span', 'meta', '');
  const prev = el('button', 'button secondary', '前へ'); prev.type = 'button';
  const next = el('button', 'button secondary', '次へ'); next.type = 'button';
  const update = () => {
    const pages = Math.max(1, Math.ceil(total / size));
    label.textContent = `${total.toLocaleString('ja-JP')}件中 ${total === 0 ? 0 : pageNo * size + 1}〜${Math.min(total, (pageNo + 1) * size)}件（${pageNo + 1}/${pages}ページ）`;
    prev.disabled = pageNo === 0; next.disabled = pageNo >= pages - 1;
  };
  prev.addEventListener('click', () => { pageNo -= 1; update(); onChange(); });
  next.addEventListener('click', () => { pageNo += 1; update(); onChange(); });
  holder.append(prev, label, next);
  return { holder, setTotal: (n) => { total = n; pageNo = 0; update(); }, page: () => pageNo };
}

function searchControls(placeholder: string, selects: { label: string; options: string[] }[], onChange: () => void): { holder: HTMLElement; query: () => string; values: () => string[] } {
  const holder = el('div', 'controls');
  const search = el('input', 'input');
  search.type = 'search'; search.placeholder = placeholder; search.setAttribute('aria-label', placeholder);
  search.addEventListener('input', onChange);
  holder.append(search);
  const sels: HTMLSelectElement[] = [];
  for (const s of selects) {
    const sel = el('select', 'input');
    sel.setAttribute('aria-label', s.label);
    const all = el('option', '', `${s.label}：すべて`); all.value = ''; sel.append(all);
    for (const o of s.options) { const opt = el('option', '', o); opt.value = o; sel.append(opt); }
    sel.addEventListener('change', onChange);
    sels.push(sel); holder.append(sel);
  }
  return { holder, query: () => search.value.trim(), values: () => sels.map((s) => s.value) };
}

function recallsSection(): HTMLElement {
  const section = el('section', '');
  section.append(el('h2', '', 'リコール実データ検索（消費者庁リコール情報サイト）'),
    el('p', '', '商品名・メーカー・型番などで検索できます。件名は公式掲載の表記のままで、型番・理由・回収方法などの詳細は公式詳細ページで確認してください。対象製品が一致しない場合に、リコール対象であると断定しません。全件（過去分含む）ではありません。'));
  const body = el('div', '', '読み込み中…');
  section.append(body);
  loadRows<RecallRow>(['recalls-1.json', 'recalls-2.json']).then(({ meta, rows }) => {
    const categories = [...new Set(rows.map((r) => r.category))].sort();
    const tableHolder = el('div', '');
    const pg = pager(() => draw(false));
    const controls = searchControls('商品名・メーカー・型番で検索', [{ label: 'カテゴリー', options: categories }, { label: '一覧区分', options: ['新規登録情報', '重要なお知らせ'] }], () => draw(true));
    const csvHolder = el('div', 'row');
    function draw(reset: boolean): void {
      const q = controls.query(); const [cat, listKind] = controls.values();
      const filtered = rows.filter((r) => (!cat || r.category === cat) && (!listKind || r.lists.includes(listKind)) && (!q || `${r.title}${r.category}`.includes(q)));
      csvHolder.replaceChildren(csvButton('consumer-recalls.csv', ['掲載日', 'カテゴリー', '件名', '対応開始日', '一覧区分', '公式詳細URL', '出典', '取得日'], filtered.map((r) => [fmt(r.postedDate), r.category, r.title, fmt(r.actionStartDate), r.lists.join('・'), r.url, '消費者庁リコール情報サイト', String(meta?.fetchedAt ?? 'データなし')])));
      if (reset) pg.setTotal(filtered.length);
      const pageRows = filtered.slice(pg.page() * 50, pg.page() * 50 + 50);
      tableHolder.replaceChildren(pageRows.length
        ? dataTable(['掲載日', 'カテゴリー', '件名（事業者名・商品名・対応内容）', '対応開始日', '公式詳細'],
          pageRows.map((r) => [fmt(r.postedDate), r.category, r.title, fmt(r.actionStartDate), link(r.url, '公式詳細')]))
        : el('p', '', '該当するリコール情報がありません。公式サイトでも検索してください。'));
    }
    const latest = rows[0];
    body.replaceChildren(metaLine(meta), el('p', 'meta', `収録${rows.length.toLocaleString('ja-JP')}件／最新掲載：${fmt(latest?.postedDate)}「${latest?.title ?? 'データなし'}」（公式掲載の表記。対象かどうかは公式詳細で確認）`), controls.holder, csvHolder, pg.holder, tableHolder);
    draw(true);
  }).catch(() => { body.replaceChildren(el('p', '', '実データの読み込みに失敗しました（未取得）。公式サイトで確認してください。'), link('https://www.recall.caa.go.jp/', '消費者庁リコール情報サイト')); });
  return section;
}

function carRecallsSection(): HTMLElement {
  const section = el('section', '');
  section.append(el('h2', '', '自動車リコール・改善対策届出 実データ検索（国土交通省）'),
    el('p', '', '2025年・2026年に国土交通省へ届け出られたリコール・改善対策の一覧です。届出者（メーカー等）の表記で検索できます。対象車種・型式・車台番号の範囲・不具合内容は公式報道発表で確認してください。自分の車が対象かどうかは、車台番号でメーカー・販売会社に確認してください。'));
  const body = el('div', '', '読み込み中…');
  section.append(body);
  loadRows<CarRecallRow>(['car-recalls-1.json', 'car-recalls-2.json']).then(({ meta, rows }) => {
    const tableHolder = el('div', '');
    const pg = pager(() => draw(false));
    const controls = searchControls('メーカー・届出者で検索（例：トヨタ）', [{ label: '区分', options: ['リコール', '改善対策'] }, { label: '届出年', options: ['2026', '2025'] }], () => draw(true));
    const csvHolder = el('div', 'row');
    function draw(reset: boolean): void {
      const q = controls.query(); const [kind, year] = controls.values();
      const filtered = rows.filter((r) => (!kind || r.kind === kind) && (!year || r.date.startsWith(year)) && (!q || r.maker.includes(q)));
      csvHolder.replaceChildren(csvButton('consumer-car-recalls.csv', ['届出日', '区分', '届出者（メーカー等）', '公式発表URL', '出典', '取得日'], filtered.map((r) => [r.date, r.kind, r.maker, r.url, '国土交通省 自動車リコール・改善対策届出', String(meta?.fetchedAt ?? 'データなし')])));
      if (reset) pg.setTotal(filtered.length);
      const pageRows = filtered.slice(pg.page() * 50, pg.page() * 50 + 50);
      tableHolder.replaceChildren(pageRows.length
        ? dataTable(['届出日', '区分', '届出者（メーカー等）', '公式発表'],
          pageRows.map((r) => [r.date, r.kind, r.maker, link(r.url, '公式発表')]))
        : el('p', '', '該当する届出がありません。2024年以前の届出は国土交通省の公式ページで確認してください。'));
    }
    body.replaceChildren(metaLine(meta), controls.holder, csvHolder, pg.holder, tableHolder);
    draw(true);
  }).catch(() => { body.replaceChildren(el('p', '', '実データの読み込みに失敗しました（未取得）。公式サイトで確認してください。'), link('https://www.mlit.go.jp/jidosha/recall.html', '国土交通省 リコール・改善対策の届出')); });
  return section;
}

function cautionsSection(): HTMLElement {
  const section = el('section', '');
  section.append(el('h2', '', '消費者庁 財産分野の注意喚起 実データ（消費者安全法）'),
    el('p', '', '2023〜2026年度に公表された財産分野の注意喚起です。注意喚起は行政処分ではなく、事業者の違法性を確定するものではありません。手口や対象事業者の詳細は公式公表で確認してください。'));
  const body = el('div', '', '読み込み中…');
  section.append(body);
  loadRows<CautionRow>(['cautions-1.json']).then(({ meta, rows }) => {
    const tableHolder = el('div', '');
    const pg = pager(() => draw(false));
    const years = [...new Set(rows.map((r) => `${r.fiscalYear}年度`))].sort().reverse();
    const controls = searchControls('件名で検索（例：偽サイト）', [{ label: '年度', options: years }], () => draw(true));
    const csvHolder = el('div', 'row');
    function draw(reset: boolean): void {
      const q = controls.query(); const [year] = controls.values();
      const filtered = rows.filter((r) => (!year || `${r.fiscalYear}年度` === year) && (!q || r.title.includes(q)));
      csvHolder.replaceChildren(csvButton('consumer-cautions.csv', ['公表日', '年度', '件名', '公式公表URL', '出典', '取得日', '注記'], filtered.map((r) => [r.date, `${r.fiscalYear}年度`, r.title, r.url, '消費者庁 財産分野の注意喚起（消費者安全法）', String(meta?.fetchedAt ?? 'データなし'), '注意喚起は行政処分ではありません'])));
      if (reset) pg.setTotal(filtered.length);
      const pageRows = filtered.slice(pg.page() * 50, pg.page() * 50 + 50);
      tableHolder.replaceChildren(pageRows.length
        ? dataTable(['公表日', '年度', '件名', '公式公表'],
          pageRows.map((r) => [r.date, `${r.fiscalYear}年度`, r.title, link(r.url, '公式公表')]))
        : el('p', '', '該当する注意喚起がありません。'));
    }
    body.replaceChildren(metaLine(meta), controls.holder, csvHolder, pg.holder, tableHolder);
    draw(true);
  }).catch(() => { body.replaceChildren(el('p', '', '実データの読み込みに失敗しました（未取得）。'), link('https://www.caa.go.jp/policies/policy/consumer_policy/caution', '消費者庁 消費者への注意喚起')); });
  return section;
}

function centersSection(): HTMLElement {
  const section = el('section', '');
  section.append(el('h2', '', '全国消費生活センター等 実データ検索'),
    el('p', '', '都道府県・市区町村・名称で検索できます。郵便番号・相談電話番号は公式CSVの表記のままで、先頭の0が落ちている行があるため、かける前に各窓口の公式ページで確認してください。受付時間は月〜日の順で、休み・未記載はデータなしと表示します。'));
  const body = el('div', '', '読み込み中…');
  section.append(body);
  loadRows<CenterRow>(['centers-1.json', 'centers-2.json', 'centers-3.json', 'centers-4.json']).then(({ meta, rows }) => {
    const prefs = [...new Set(rows.map((r) => r[1]))];
    const kinds = [...new Set(rows.map((r) => r[2]))];
    const tableHolder = el('div', '');
    const pg = pager(() => draw(false));
    const controls = searchControls('窓口名・市区町村で検索', [{ label: '都道府県', options: prefs }, { label: '区分', options: kinds }], () => draw(true));
    const csvHolder = el('div', 'row');
    function draw(reset: boolean): void {
      const q = controls.query(); const [pref, kind] = controls.values();
      const filtered = rows.filter((r) => (!pref || r[1] === pref) && (!kind || r[2] === kind) && (!q || `${r[3]}${r[5]}${r[2]}`.includes(q)));
      const daysCsv = ['月', '火', '水', '木', '金', '土', '日'];
      csvHolder.replaceChildren(csvButton('consumer-centers.csv', ['都道府県', '区分', '名称', '郵便番号（要確認）', '住所', '相談電話（要確認）', '受付時間（月〜日）', '公式サイト', '出典', '取得日', '注記'], filtered.map((r) => [r[1], r[2], r[3], fmt(r[4]), `${r[5]}${r[6] ? ` ${r[6]}` : ''}`, fmt(r[7]), r[10].map((h, i) => `${daysCsv[i]}:${h ?? 'データなし'}`).join(' '), fmt(r[8]), '国民生活センター 全国消費生活センター等一覧', String(meta?.fetchedAt ?? 'データなし'), '郵便番号・相談電話番号は公式CSVの表記のまま（先頭の0が落ちている行があるため要確認）'])));
      if (reset) pg.setTotal(filtered.length);
      const pageRows = filtered.slice(pg.page() * 50, pg.page() * 50 + 50);
      const days = ['月', '火', '水', '木', '金', '土', '日'];
      tableHolder.replaceChildren(pageRows.length
        ? dataTable(['都道府県', '区分', '名称', '住所', '相談電話（要確認）', '受付時間', '公式サイト'],
          pageRows.map((r) => [r[1], r[2], r[3], `${r[5]}${r[6] ? ` ${r[6]}` : ''}`, fmt(r[7]),
            r[10].map((h, i) => `${days[i]}:${h ?? 'データなし'}`).join(' '),
            r[8] ? link(r[8], '公式サイト') : 'データなし']))
        : el('p', '', '該当する窓口がありません。消費者ホットライン188へご相談ください。'));
    }
    body.replaceChildren(metaLine(meta), controls.holder, csvHolder, pg.holder, tableHolder);
    draw(true);
  }).catch(() => { body.replaceChildren(el('p', '', '実データの読み込みに失敗しました（未取得）。'), link('https://www.kokusen.go.jp/map/index.html', '国民生活センター 全国の消費生活センター等')); });
  return section;
}

function actionsSection(): HTMLElement {
  const section = el('section', '');
  section.append(el('h2', '', '特定商取引法 執行事例 実データ検索'),
    el('p', '', '消費者庁が公表した執行事例（行政処分）です。単なる苦情や未確認の口コミとは区別します。同名企業の誤認を防ぐため、処分日・処分行政庁・取扱商品役務も合わせて確認してください。処分の取消し・変更は公式公表で確認してください。'));
  const body = el('div', '', '読み込み中…');
  section.append(body);
  loadRows<TokushohoRow>(['tokushoho-1.json', 'tokushoho-2.json', 'tokushoho-3.json']).then(({ meta, rows }) => {
    const types = [...new Set(rows.map((r) => r[2] ?? '').filter(Boolean))].sort();
    const years = [...new Set(rows.map((r) => (r[6] ?? '').slice(0, 4)).filter((y) => /^\d{4}$/.test(y)))].sort().reverse();
    const tableHolder = el('div', '');
    const pg = pager(() => draw(false));
    const controls = searchControls('事業者名・取扱商品で検索', [{ label: '取引類型', options: types }, { label: '処分年', options: years }], () => draw(true));
    const csvHolder = el('div', 'row');
    function draw(reset: boolean): void {
      const q = controls.query(); const [type, year] = controls.values();
      const filtered = rows.filter((r) => (!type || r[2] === type) && (!year || (r[6] ?? '').startsWith(year)) && (!q || `${r[0] ?? ''}${r[3] ?? ''}${r[1] ?? ''}`.includes(q)));
      csvHolder.replaceChildren(csvButton('consumer-tokushoho.csv', ['事業者名', '処分内容', '取引類型', '取扱商品・役務', '違反行為', '適用条項', '処分日', '処分行政庁', '出典', '取得日', '注記'], filtered.map((r) => [fmt(r[0]), fmt(r[1]), fmt(r[2]), fmt(r[3]), fmt(r[4]), fmt(r[5]), fmt(r[6]), fmt(r[7]), '消費者庁 特定商取引法ガイド 執行事例', String(meta?.fetchedAt ?? 'データなし'), '行政処分の公表事例です。同名企業の誤認を防ぐため処分日・処分行政庁も合わせて確認してください'])));
      if (reset) pg.setTotal(filtered.length);
      const pageRows = filtered.slice(pg.page() * 50, pg.page() * 50 + 50);
      tableHolder.replaceChildren(pageRows.length
        ? dataTable(['事業者名', '処分内容', '取引類型', '取扱商品・役務', '違反行為', '適用条項', '処分日', '処分行政庁'],
          pageRows.map((r) => [fmt(r[0]), fmt(r[1]), fmt(r[2]), fmt(r[3]), fmt(r[4]), fmt(r[5]), fmt(r[6]), fmt(r[7])]))
        : el('p', '', '該当する執行事例がありません。公表されていないことは、問題がないことの証明にはなりません。'));
    }
    body.replaceChildren(metaLine(meta), controls.holder, csvHolder, pg.holder, tableHolder);
    draw(true);
  }).catch(() => { body.replaceChildren(el('p', '', '実データの読み込みに失敗しました（未取得）。'), link('https://www.no-trouble.caa.go.jp/search/', '消費者庁 特定商取引法ガイド 執行事例の検索')); });
  return section;
}

function enforcementSection(title: string): HTMLElement {
  const section = el('section', '');
  section.append(el('h2', '', title),
    el('p', '', '消費者庁「執行状況」の公表一覧です。行政処分のほか、注意喚起・確約計画認定など処分以外の公表も含むため、種別と内容は公式ページで確認してください。'));
  const body = el('div', '', '読み込み中…');
  section.append(body);
  loadRows<EnforcementRow>(['enforcement-1.json']).then(({ meta, rows }) => {
    const tableHolder = el('div', '');
    const pg = pager(() => draw(false));
    const years = [...new Set(rows.map((r) => r.date.slice(0, 4)))].sort().reverse();
    const controls = searchControls('件名で検索', [{ label: '分類', options: ['取引', '表示'] }, { label: '公表年', options: years }], () => draw(true));
    const csvHolder = el('div', 'row');
    function draw(reset: boolean): void {
      const q = controls.query(); const [cat, year] = controls.values();
      const filtered = rows.filter((r) => (!cat || r.category === cat) && (!year || r.date.startsWith(year)) && (!q || r.title.includes(q)));
      csvHolder.replaceChildren(csvButton('consumer-enforcement.csv', ['公表日', '分類', '件名', '公式公表URL', '出典', '取得日', '注記'], filtered.map((r) => [r.date, r.category, r.title, r.url, '消費者庁 執行状況', String(meta?.fetchedAt ?? 'データなし'), '行政処分のほか注意喚起・確約計画認定など処分以外の公表を含みます'])));
      if (reset) pg.setTotal(filtered.length);
      const pageRows = filtered.slice(pg.page() * 50, pg.page() * 50 + 50);
      tableHolder.replaceChildren(pageRows.length
        ? dataTable(['公表日', '分類', '件名', '公式公表'],
          pageRows.map((r) => [r.date, r.category === '取引' ? '取引（特定商取引法等）' : '表示（景品表示法等）', r.title, link(r.url, '公式公表')]))
        : el('p', '', '該当する公表がありません。'));
    }
    body.replaceChildren(metaLine(meta), controls.holder, csvHolder, pg.holder, tableHolder);
    draw(true);
  }).catch(() => { body.replaceChildren(el('p', '', '実データの読み込みに失敗しました（未取得）。'), link('https://www.caa.go.jp/notice/enforcement/', '消費者庁 執行状況')); });
  return section;
}

// ---- ページ ----
function renderHome(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'JAPAN CONSUMER INTELLIGENCE'), notice(), hotline());
  const stats = el('div', 'card-grid');
  const statData: [string, string][] = [
    ['417件', 'リコール実データ（消費者庁）'],
    ['496件', '自動車リコール・改善対策届出（国土交通省）'],
    ['41表・636行', '消費者事故等・消費生活相談統計（e-Stat）'],
    ['30件', '財産分野の注意喚起（消費者庁）'],
    ['1,166件', '全国消費生活センター等'],
    ['547件', '特定商取引法 執行事例'],
    ['279件', '消費者庁 執行状況・公表一覧'],
    ['9指標', '消費者関連統計（e-Stat）'],
    ['63件', '公式確認済みカテゴリ'],
  ];
  for (const [value, label] of statData) {
    const card = el('div', 'card stat-card');
    card.append(el('p', 'stat-value', value), el('p', 'stat-label', label));
    stats.append(card);
  }
  page.append(stats);
  const nav: [string, string, string][] = [
    ['#/recalls', 'リコール検索', '商品名・メーカー・型番から回収・交換・修理情報を探す'],
    ['#/accidents', '製品事故', '発火・感電・誤飲などの事故分類と公式確認先'],
    ['#/troubles', '消費者トラブル', '訪問販売・定期購入・偽通販などの手口と予防'],
    ['#/actions', '行政処分', '業務停止命令・措置命令などの公表情報（苦情と区別）'],
    ['#/support', '相談窓口', '消費生活センター・188・専門窓口を全国検索'],
    ['#/alerts', '注意喚起', '消費者庁・国民生活センター・NITE等の公表'],
    ['#/knowledge', '消費者向け知識', '契約・通信販売・クーリングオフの基本'],
    ['#/regions', '地域別', '47都道府県の相談窓口数と消費者関連統計'],
    ['#/data', '実データ・統計', '消費者物価・家計消費支出・小売などの公式統計'],
    ['#/ai', 'AI消費者相談', '確認項目の整理と相談先の案内（法的判断はしない）'],
  ];
  const grid = el('div', 'card-grid');
  for (const [href, title, desc] of nav) {
    const card = el('article', 'card');
    const a = el('a', 'chip', title); a.href = href;
    card.append(el('h3', '', title), el('p', '', desc), a);
    grid.append(card);
  }
  page.append(el('h2', '', '機能一覧'), grid);
  const latest = el('section', '');
  latest.append(el('h2', '', '最新リコール情報（実データ）'));
  const body = el('div', '', '読み込み中…');
  latest.append(body);
  loadRows<RecallRow>(['recalls-1.json']).then(({ meta, rows }) => {
    body.replaceChildren(metaLine(meta),
      dataTable(['掲載日', 'カテゴリー', '件名', '公式詳細'],
        rows.slice(0, 5).map((r) => [fmt(r.postedDate), r.category, r.title, link(r.url, '公式詳細')])),
      (() => { const a = el('a', 'chip', 'リコール検索へ'); a.href = '#/recalls'; return a; })());
  }).catch(() => { body.replaceChildren(el('p', '', '実データの読み込みに失敗しました（未取得）。')); });
  page.append(latest);
  root.replaceChildren(page);
}

function renderAccidents(): void {
  categoryPage('製品事故データベース', '事故原因が確定していない場合は、推測を原因として掲載しません。個別事故は公表機関の公式情報で確認してください。', ACCIDENT_CATEGORIES, '事故分類で検索（例：発火）', () => {
    const box = el('div', 'card notice');
    box.append(el('strong', '', 'NITE製品事故情報の実データについて（未収録・理由明記）'),
      el('p', '', 'NITE（製品評価技術基盤機構）の製品事故情報は、CSV/API等のオープンデータ提供が確認できず、公式サイトの利用条件で私的利用・引用の範囲を超える複製・公衆送信には機構の使用許諾が必要とされているため、許諾なしでは取得・再配布していません。製品名での事故・リコール検索は公式ツールSAFE-Liteをご利用ください。'),
      link('https://www.nite.go.jp/jiko/jikojohou/safe-lite.html', 'NITE SAFE-Lite（公式）'));
    return box;
  });
}

function renderRegions(): void {
  const page = el('section', '');
  page.append(el('h1', '', '地域別 消費者安全情報'), notice(),
    el('p', '', '都道府県別の消費生活センター等件数（国民生活センター公式一覧、2026-08-31現在）と、消費者関連統計の最新値を表示します。被害者個人や特定の世帯を識別できる情報は掲載しません。相談件数と実際の被害件数は混同しないでください。'));
  const search = el('input', 'input');
  search.type = 'search'; search.placeholder = '都道府県で検索（例：東京）'; search.setAttribute('aria-label', '都道府県で検索');
  const holder = el('div', '');
  const draw = () => {
    const q = search.value.trim();
    const filtered = REGION_STATS.filter((r) => !q || r.prefecture.includes(q));
    const grid = el('div', 'card-grid');
    for (const r of filtered) {
      const card = el('article', 'card');
      const a = el('a', 'chip', '相談窓口を検索'); a.href = '#/support';
      card.append(el('h3', '', r.prefecture),
        el('p', '', `消費生活センター等：${r.centers.toLocaleString('ja-JP')}件`),
        el('p', 'meta', `消費支出（二人以上の世帯、${r.spendYear}年）：${fmt(r.spend)}円／小売業年間商品販売額（${r.retailYear}年）：${fmt(r.retail)}百万円`),
        el('p', 'meta', `出典：国民生活センター公式一覧・e-Stat統計ダッシュボード／${CONFIRMED}`), a);
      grid.append(card);
    }
    holder.replaceChildren(filtered.length ? grid : el('p', '', '該当する都道府県がありません。'));
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, holder);
  root.replaceChildren(page);
}

interface ConsumerTable { id: string; title: string; rows: string[][]; url: string }
function consumerStatsSection(): HTMLElement {
  const section = el('section', '');
  section.append(el('h2', '', '消費者事故等・消費生活相談統計（令和7年度報告・41表）'),
    el('p', '', '消費者庁「消費者事故等に関する情報の集約及び分析の取りまとめ結果の報告」（2025年度）の統計表です。消費生活相談件数の推移、商品・サービス別上位件数、定期購入・SNS・フィッシング・サポート詐欺などの相談推移、消費者事故・危害・危険情報、重大製品事故件数を含みます。相談件数はPIO-NETに登録された苦情相談に基づく集計で、実際の被害件数や行政処分の件数ではありません。'));
  const body = el('div', '', '読み込み中…');
  section.append(body);
  loadJson<{ meta: Record<string, unknown>; tables: ConsumerTable[] }>('consumer-stats-1.json').then(({ meta, tables }) => {
    const holder = el('div', '');
    const select = el('select', 'input');
    select.setAttribute('aria-label', '統計表を選択');
    for (const [i, t] of tables.entries()) {
      const opt = el('option', '', t.title); opt.value = String(i); select.append(opt);
    }
    const tableHolder = el('div', '');
    const draw = () => {
      const t = tables[Number(select.value)] ?? tables[0];
      if (!t) return;
      const cols = Math.max(...t.rows.map((r) => r.length), 1);
      const rows = t.rows.map((r) => [...r, ...Array<string>(cols - r.length).fill('')].map((c) => c === '' ? 'データなし' : c));
      tableHolder.replaceChildren(el('h3', '', t.title),
        dataTable(Array.from({ length: cols }, (_, i) => `項目${i + 1}`), rows),
        link(t.url, '公式CSVを開く'));
    };
    select.addEventListener('change', draw);
    holder.append(metaLine(meta), select, tableHolder);
    body.replaceChildren(holder);
    draw();
  }).catch(() => { body.replaceChildren(el('p', '', '実データの読み込みに失敗しました（未取得）。'), link('https://www.e-stat.go.jp/stat-search/files?toukei=00160004&layout=dataset', 'e-Stat 消費者事故等に関する情報の集約及び分析の取りまとめ結果の報告')); });
  return section;
}

interface Indicator { code: string; name: string; unit: string; stat: string; scope: string; years: number[]; rows: (number | null)[][] }
function renderData(): void {
  const page = el('section', '');
  page.append(el('h1', '', '実データ・消費者関連統計'), notice(),
    el('p', '', 'e-Stat統計ダッシュボードの公式統計です。欠損はデータなしと表示し、0とは区別します。消費生活相談件数は統計ダッシュボードに該当指標が確認できなかったため、下の「消費者事故等・消費生活相談統計」で収録しています。'));
  const body = el('div', '', '読み込み中…');
  page.append(body);
  loadJson<{ meta: Record<string, unknown>; prefectures: string[]; indicators: Indicator[] }>('statistics.json').then((data) => {
    const holder = el('div', '');
    holder.append(metaLine(data.meta));
    for (const ind of data.indicators) {
      holder.append(el('h3', '', `${ind.name}${ind.unit ? `（${ind.unit}）` : ''}`),
        el('p', 'meta', `出典統計：${ind.stat}／対象：${ind.scope === 'national' ? '全国' : '都道府県別'}／期間：${ind.years[0]}〜${ind.years[ind.years.length - 1]}年`));
      if (ind.scope === 'national') {
        holder.append(dataTable(['年', ...ind.years.map(String)], [['全国値', ...ind.rows.map((v) => fmt(Array.isArray(v) ? v[0] : v))]]));
      } else {
        const latestYear = ind.years[ind.years.length - 1];
        holder.append(dataTable(['都道府県', `${latestYear}年（最新）`],
          data.prefectures.map((p, i) => [p, fmt(ind.rows[i]?.[ind.rows[i].length - 1])])));
      }
    }
    body.replaceChildren(holder);
  }).catch(() => { body.replaceChildren(el('p', '', '実データの読み込みに失敗しました（未取得）。')); });
  const catalog = el('section', '');
  catalog.append(el('h2', '', 'data.go.jp 関連データセット（メタデータ）'));
  const cbody = el('div', '', '読み込み中…');
  catalog.append(cbody);
  loadJson<{ meta: Record<string, unknown>; rows: { query: string; title: string; organization: string | null; license: string | null; formats: string[]; url: string }[] }>('datagojp-catalog.json').then(({ meta, rows }) => {
    cbody.replaceChildren(metaLine(meta),
      dataTable(['検索語', 'データセット名', '提供組織', '形式', 'リンク'],
        rows.map((r) => [r.query, r.title, fmt(r.organization), r.formats.join('・') || 'データなし', link(r.url, '詳細')])));
  }).catch(() => { cbody.replaceChildren(el('p', '', '読み込みに失敗しました（未取得）。')); });
  page.append(catalog);
  page.append(consumerStatsSection());
  root.replaceChildren(page);
}

interface Bookmark { title: string; kind: string; note: string }
function loadBookmarks(): Bookmark[] {
  try {
    const parsed = JSON.parse(localStorage.getItem('japan-consumer-intelligence:bookmarks') ?? '[]') as Bookmark[];
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}
function renderBookmarks(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'ブックマーク'), notice(),
    el('p', '', 'ブックマークはこのブラウザ内にのみ保存され、サーバーへ送信されません。相談者の氏名・住所・電話番号、カード番号、認証情報などの個人情報は入力しないでください。'));
  const list = el('div', '');
  const draw = () => {
    const items = loadBookmarks();
    list.replaceChildren(...(items.length ? items.map((b, i) => {
      const row = el('div', 'row task-row');
      row.append(el('span', '', `${b.title}（${b.kind}）${b.note ? `：${b.note}` : ''}`));
      const del = el('button', 'button secondary', '削除'); del.type = 'button';
      del.addEventListener('click', () => {
        const next = loadBookmarks(); next.splice(i, 1);
        localStorage.setItem('japan-consumer-intelligence:bookmarks', JSON.stringify(next));
        draw();
      });
      row.append(del);
      return row;
    }) : [el('p', '', 'ブックマークはまだありません。')]));
  };
  const form = el('form', 'form');
  const title = el('input', 'input'); title.required = true; title.placeholder = 'タイトル（例：気になるリコール）'; title.setAttribute('aria-label', 'タイトル');
  const kind = el('input', 'input'); kind.placeholder = '種類（例：リコール）'; kind.setAttribute('aria-label', '種類');
  const note = el('input', 'input'); note.placeholder = 'メモ（個人情報は入力しない）'; note.setAttribute('aria-label', 'メモ');
  const button = el('button', 'button', 'ブックマークを追加'); button.type = 'submit';
  form.append(title, kind, note, button);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const items = loadBookmarks();
    items.push({ title: title.value.trim(), kind: kind.value.trim() || '未分類', note: note.value.trim() });
    localStorage.setItem('japan-consumer-intelligence:bookmarks', JSON.stringify(items));
    title.value = ''; kind.value = ''; note.value = '';
    draw();
  });
  draw();
  page.append(list, form);
  root.replaceChildren(page);
}

function renderAi(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'AI消費者相談'), notice(), hotline(),
    el('p', '', '質問内容を分類し、確認項目と相談先を整理します。AIは法律判断や返金・解約の結果を保証しません。緊急性がある場合や個別の法的判断が必要な場合は、消費者ホットライン188や専門家へご相談ください。個人情報や決済情報は入力しないでください。'));
  const form = el('form', 'form');
  const input = el('input', 'input');
  input.required = true;
  input.placeholder = '相談を入力（例：定期購入を解約するときの注意点は？）';
  input.setAttribute('aria-label', '消費者相談');
  const button = el('button', 'button', '案内文を作成'); button.type = 'submit';
  const result = el('div', 'card');
  result.append(el('p', '', '相談を入力すると、確認項目のチェックリストと、ブラウザ版AIへ貼り付けるための指示文を作成します。'));
  form.append(input, button);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const q = input.value.trim();
    result.replaceChildren(
      el('h3', '', '確認項目の整理（AI参考・未確認）'),
      el('p', '', `相談内容：${q}`),
      el('p', '', 'チェックリスト：①商品・サービス名、事業者名、契約日と金額を整理する ②契約書・最終確認画面・広告の保存（スクリーンショット等） ③解約・返品条件と期限の確認 ④リコール・行政処分の公表有無を本サイトと公式ページで確認 ⑤相談先は消費者ホットライン188・消費生活センター。クレジットカード番号や認証情報を第三者に伝えない。'),
      el('p', 'meta', '以下の指示文をブラウザ版AIに貼り付けると、整理の補助に使えます。法的判断や返金・解約結果の保証はさせないでください。'),
      el('p', '', `次の消費者トラブルに関する相談について、公的機関の情報に基づく確認項目と相談先の整理だけを行ってください。出典のない情報を生成せず、法律判断や返金・解約の結果を保証しないでください。緊急性や個別判断が必要な場合は消費者ホットライン188等の相談窓口を案内してください。相談：${q}`),
    );
  });
  page.append(form, result);
  root.replaceChildren(page);
}

function renderSources(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'データソース・更新状況'), notice(),
    el('p', '', '利用条件が確認できる公式・公開データのみを取り込みます。無断スクレイピングはしません。取得できない情報は理由を明記して公式リンクで案内します。'));
  const body = el('div', '', '読み込み中…');
  page.append(body);
  loadJson<{ fetchedAt: string; totalCount: number; datasets: { label: string; source: string; sourceUrl: string; license: string; count: number; fetchedAt?: string; note?: string }[]; unavailable: { label: string; sourceUrl: string; reason: string }[] }>('data-manifest.json').then((m) => {
    const grid = el('div', 'card-grid');
    for (const d of m.datasets) {
      const card = el('article', 'card');
      card.append(el('h3', '', `${d.label}（${d.count.toLocaleString('ja-JP')}件）`),
        el('p', 'meta', `${d.source}／取得日：${d.fetchedAt ?? m.fetchedAt}／利用条件：${d.license}${d.note ? `／注記：${d.note}` : ''}`),
        link(d.sourceUrl, '公式ページを開く'));
      grid.append(card);
    }
    const holder = el('div', '');
    holder.append(el('p', '', `実データ合計：${m.totalCount.toLocaleString('ja-JP')}件（最新取得日：${m.fetchedAt}、静的スナップショット。データセットごとの取得日は各カードに表示し、定期再取得で更新します）`), grid);
    for (const u of m.unavailable) {
      const box = el('div', 'card notice');
      box.append(el('strong', '', `${u.label}（未収録）`), el('p', '', u.reason), link(u.sourceUrl, '公式ページを開く'));
      holder.append(box);
    }
    body.replaceChildren(holder);
  }).catch(() => { body.replaceChildren(el('p', '', '読み込みに失敗しました（未取得）。')); });
  root.replaceChildren(page);
}

function renderAbout(): void {
  const page = el('section', '');
  page.append(el('h1', '', '運用方針'),
    el('p', 'lead', '開発・運用は完全無料です。有料API・従量課金・自動アップグレード・自動チャージは禁止し、無料枠を超えた場合は処理を停止します。クレジットカード登録が必要なサービスは原則採用しません。'),
    el('p', '', '消費者の安全・権利保護・被害予防を最優先とし、行政機関・公的機関の公開情報を中心に扱います。出典・公表日・更新日・確認状態を表示し、確認済み情報と未確認情報を区別します。'),
    el('p', '', '事業者や商品を根拠なく危険と判断しません。行政処分と単なる苦情を区別し、同名企業の誤認を防ぎます。未確認の疑惑や口コミを処分情報として扱いません。'),
    el('p', '', '相談者の氏名・住所・電話番号、クレジットカード番号、認証情報を収集・公開しません。被害者個人を特定できる情報を掲載しません。個人の相談内容を無断で公開データに転用しません。'),
    el('p', '', 'AIによる法的判断を確定的な回答として提供せず、返金・解約の結果を保証しません。本サイトは情報収集と相談先案内を支援するもので、行政機関・弁護士・専門家の判断を代替しません。'),
    el('p', '', '誤情報が確認された場合は迅速に修正します。情報の訂正・削除の要望は、出典の公表機関の公式窓口でもご確認ください。'));
  root.replaceChildren(page);
}

function route(): void {
  const hash = location.hash;
  if (hash.startsWith('#/recalls')) categoryPage('商品安全・リコール検索', '回収・交換・修理の公式情報を分類と実データで確認できます。', RECALL_CATEGORIES, 'リコール分類で検索（例：家電）', () => { const wrap = el('div', ''); wrap.append(recallsSection(), carRecallsSection()); return wrap; });
  else if (hash.startsWith('#/accidents')) renderAccidents();
  else if (hash.startsWith('#/troubles')) categoryPage('消費者トラブル・悪質商法', '被害情報は公的機関の公表情報や十分に確認された情報を優先します。手口別の予防と相談先を確認してください。', TROUBLE_CATEGORIES, 'トラブルで検索（例：定期購入）', hotline);
  else if (hash.startsWith('#/actions')) categoryPage('事業者行政処分情報', '行政処分と単なる苦情を区別します。処分の取消し・変更・終了は公式公表で確認してください。', ACTION_CATEGORIES, '処分で検索（例：業務停止）', actionsSection);
  else if (hash.startsWith('#/support')) categoryPage('全国消費者相談・支援窓口', '電話番号や受付時間は公式情報を優先し、古い情報を表示し続けないよう取得日を明記します。', SUPPORT_CATEGORIES, '窓口で検索（例：188）', centersSection);
  else if (hash.startsWith('#/alerts')) categoryPage('消費者向け注意喚起', '公的機関が発表した注意喚起の情報源です。発表とAIによる重要度判定は区別します。', ALERT_SOURCES, '情報源で検索（例：消費者庁）', () => { const wrap = el('div', ''); wrap.append(cautionsSection(), enforcementSection('消費者庁 執行状況・公表一覧（注意喚起を含む）')); return wrap; });
  else if (hash.startsWith('#/knowledge')) categoryPage('消費者向け知識', '法律・制度の説明には公式資料と確認日を表示します。初心者でも理解できる説明を優先します。', KNOWLEDGE_CATEGORIES, '知識で検索（例：クーリングオフ）');
  else if (hash.startsWith('#/regions')) renderRegions();
  else if (hash.startsWith('#/data')) renderData();
  else if (hash.startsWith('#/bookmarks')) renderBookmarks();
  else if (hash.startsWith('#/ai')) renderAi();
  else if (hash.startsWith('#/sources')) renderSources();
  else if (hash.startsWith('#/about')) renderAbout();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
