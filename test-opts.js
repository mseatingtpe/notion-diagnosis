/* 只測 choice/multi 的純邏輯：從 index.html 抽出三個函式，套上最小 stub。
   node test-opts.js  →  全過印 ALL PASS */
const fs = require('fs');

const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const grab = name => {
  const i = html.indexOf('function ' + name + '(');
  if (i < 0) throw new Error('missing ' + name);
  const j = html.indexOf('\n}\n', i);
  return html.slice(i, j + 3);
};

let answers = {};
const saveDraft = () => {};
const renderOpts = () => {};
const document = { querySelector: () => null, querySelectorAll: () => [] };

const src = [grab('optValues'), grab('toggleOpt'), grab('displayValue')].join('\n');
const { optValues, toggleOpt, displayValue } = new Function(
  'answers', 'saveDraft', 'renderOpts', 'document', 'swipeData',
  src + '\nreturn { optValues, toggleOpt, displayValue };'
)(answers, saveDraft, renderOpts, document, () => ({ yes: [], no: [] }));

const fails = [];
const eq = (label, got, want) => {
  const a = JSON.stringify(got), b = JSON.stringify(want);
  if (a !== b) fails.push(label + ': got ' + a + ', want ' + b);
};

// 這個選項自己含頓號——就是原本會壞掉的那個
const tricky = '要接現成的（Google、Slack、發票系統之類）';
const choice = { id: 'integrate', type: 'choice', options: ['不用串', tricky, '要讓外部系統來接我們的資料'] };
const multi = { id: 'tools', type: 'multi', options: ['Notion', 'Excel', 'Line'] };

toggleOpt(choice, tricky);
eq('choice 選含頓號的選項', optValues(choice), [tricky]);
eq('choice 輸出還原', displayValue(choice), tricky);

toggleOpt(choice, '不用串');
eq('choice 單選會換掉前一個', optValues(choice), ['不用串']);

toggleOpt(choice, '不用串');
eq('choice 再點一次取消', optValues(choice), []);
eq('取消後存空字串', answers.integrate, '');
eq('取消後不進輸出', displayValue(choice), '');

toggleOpt(multi, 'Notion');
toggleOpt(multi, 'Line');
eq('multi 可複選', optValues(multi), ['Notion', 'Line']);
eq('multi 輸出用頓號串', displayValue(multi), 'Notion、Line');
toggleOpt(multi, 'Notion');
eq('multi 可取消單一項', optValues(multi), ['Line']);

// 舊格式／髒資料不應該炸
answers.integrate = '亂寫的東西';
eq('壞掉的草稿回空陣列', optValues(choice), []);
answers.integrate = JSON.stringify(['已經不存在的選項']);
eq('選項改過後濾掉舊值', optValues(choice), []);

if (fails.length) { console.error('FAIL\n' + fails.join('\n')); process.exit(1); }
console.log('ALL PASS');
