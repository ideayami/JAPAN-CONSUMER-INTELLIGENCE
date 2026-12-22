import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const main = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');
const categories = readFileSync(new URL('../src/categories.ts', import.meta.url), 'utf8');
test('確認状態と未確認の区別表示がある', () => {
  assert.match(main, /公式情報で確認/);
  assert.match(main, /未確認/);
  assert.match(main, /消費者ホットライン188|消費者ホットライン 188/);
});
test('公的情報源リンクがある', () => {
  assert.match(categories, /caa\.go\.jp/);
  assert.match(categories, /kokusen\.go\.jp/);
  assert.match(categories, /nite\.go\.jp/);
});
test('公開サイトにGit情報がない', () => {
  assert.doesNotMatch(main, /github/i);
  assert.doesNotMatch(categories, /github/i);
});
test('カテゴリ63件と地域47件がある', () => {
  assert.equal((categories.match(/"sourceUrl"/g) ?? []).length, 63);
  assert.equal((categories.match(/"prefecture"/g) ?? []).length, 47);
});
test('実データJSONが収録され件数が一致する', () => {
  const manifest = JSON.parse(readFileSync(new URL('../public/data/data-manifest.json', import.meta.url), 'utf8'));
  assert.equal(manifest.totalCount, 3620);
  const counts = { recalls: 0, centers: 0, tokushoho: 0, enforcement: 0, carRecalls: 0, cautions: 0 };
  for (const name of ['recalls-1.json', 'recalls-2.json']) {
    const d = JSON.parse(readFileSync(new URL(`../public/data/${name}`, import.meta.url), 'utf8'));
    counts.recalls += d.rows.length;
  }
  for (let i = 1; i <= 4; i++) {
    const d = JSON.parse(readFileSync(new URL(`../public/data/centers-${i}.json`, import.meta.url), 'utf8'));
    counts.centers += d.rows.length;
  }
  for (let i = 1; i <= 3; i++) {
    const d = JSON.parse(readFileSync(new URL(`../public/data/tokushoho-${i}.json`, import.meta.url), 'utf8'));
    counts.tokushoho += d.rows.length;
  }
  const enf = JSON.parse(readFileSync(new URL('../public/data/enforcement-1.json', import.meta.url), 'utf8'));
  counts.enforcement = enf.rows.length;
  for (const name of ['car-recalls-1.json', 'car-recalls-2.json']) {
    const d = JSON.parse(readFileSync(new URL(`../public/data/${name}`, import.meta.url), 'utf8'));
    counts.carRecalls += d.rows.length;
  }
  const cautions = JSON.parse(readFileSync(new URL('../public/data/cautions-1.json', import.meta.url), 'utf8'));
  counts.cautions = cautions.rows.length;
  assert.deepEqual(counts, { recalls: 417, centers: 1166, tokushoho: 547, enforcement: 279, carRecalls: 496, cautions: 30 });
  const consumerStats = JSON.parse(readFileSync(new URL('../public/data/consumer-stats-1.json', import.meta.url), 'utf8'));
  assert.equal(consumerStats.tables.length, 41);
  assert.equal(consumerStats.tables.reduce((sum, t) => sum + t.rows.length, 0), 636);
  assert.equal(manifest.datasets.reduce((sum, d) => sum + d.count, 0), manifest.totalCount);
  assert.ok(existsSync(new URL('../public/data/statistics.json', import.meta.url)));
});

test('リコール再取得とCSV・一覧区分絞り込みがある', () => {
  assert.match(main, /一覧区分/);
  assert.match(main, /出典付きCSV/);
  const d = JSON.parse(readFileSync(new URL('../public/data/recalls-1.json', import.meta.url), 'utf8'));
  assert.equal(d.meta.fetchedAt, '2026-12-23');
  assert.equal(d.rows[0].postedDate, '2026-12-22');
});

test('自動車・注意喚起・執行状況のCSVと年絞り込み、トップ件数が実データと一致', () => {
  assert.match(main, /417件/);
  assert.doesNotMatch(main, /396件|394件/);
  assert.match(main, /consumer-car-recalls\.csv/);
  assert.match(main, /consumer-cautions\.csv/);
  assert.match(main, /consumer-enforcement\.csv/);
  assert.match(main, /公表年/);
  assert.match(main, /注意喚起は行政処分ではありません/);
});

test('相談窓口・執行事例のCSVと区分・処分年絞り込みがある', () => {
  assert.match(main, /consumer-centers\.csv/);
  assert.match(main, /consumer-tokushoho\.csv/);
  assert.match(main, /処分年/);
  assert.match(main, /相談電話（要確認）/);
  assert.match(main, /同名企業の誤認を防ぐため処分日・処分行政庁も合わせて確認/);
});
