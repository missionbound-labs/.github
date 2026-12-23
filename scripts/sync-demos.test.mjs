// @ts-check
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readCards, replaceTable, table } from './sync-demos.mjs';

const readme = `| # | Demo | The claim | Runs on | Prompt |
|---|---|---|---|---|
| 05 | [Budget](demos/05-budget/) | A claim | AWS | [AGENT-PROMPT.md](demos/05-budget/AGENT-PROMPT.md) |
| 18 | [Crema](demos/18-crema/) | Another | Browser | [Agent setup](demos/18-crema/AGENT-PROMPT.md) |

| 06 | Planned demo | Later | Your machine |
`;
const gallery = `const labs=[
  ['18.1','learn','crema/transfer.html','learning','RU','#fff',
    ['Training','x','y'],['a','b','c']],
  ['18','crema','crema/','control','EN','#fff',
    ['Crema','x','y'],['a','b','c']],
];
`;
const folders = ['05-budget', '18-crema'];

test('lists every published demo, its browser pages, and no planned demo', () => {
  const rows = table(readme, gallery, folders).split('\n').slice(2);
  assert.equal(rows.length, 2);
  assert.match(rows[0], /demos\/05-budget\).*\| – \| AWS/);
  assert.match(rows[1], /\[Crema\]\(https:\/\/missionboundlabs\.com\/crema\/\) · \[Training\]\(https:\/\/missionboundlabs\.com\/crema\/transfer\.html\) \(not in English yet\)/);
});

test('fails instead of dropping a demo or a card', () => {
  assert.throws(() => table(readme, gallery, [...folders, '22-new']), /22-new/);
  assert.throws(() => table(readme, gallery, ['18-crema']), /05-budget/);
  assert.throws(() => table(readme, gallery.replaceAll("'18", "'30"), folders), /without a demo/);
  assert.throws(() => readCards(gallery.replace("['Crema'", '["Crema"')), /1 of 2/);
  assert.throws(() => readCards(gallery.replace("'Crema'", "'The Agent\\'s Ticket'")), /1 of 2/);
  assert.throws(() => readCards(''), /0 of 0/);
});

test('needs both markers', () => {
  assert.throws(() => replaceTable('no markers', 'x'), /markers/);
});
