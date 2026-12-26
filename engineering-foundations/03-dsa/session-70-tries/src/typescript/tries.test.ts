import { test } from 'node:test';
import assert from 'node:assert';
import { Trie,wordBreak } from './tries.ts';
test('basic',()=>{
  const t=new Trie();t.insert('apple');t.insert('app');t.insert('application');
  assert.ok(t.search('app'));assert.ok(t.search('apple'));assert.ok(!t.search('appl'));
  assert.ok(t.startsWith('app'));assert.ok(!t.startsWith('banana'));
});
test('autocomplete',()=>{
  const t=new Trie();
  for(const w of ['car','card','care','dog','dot'])t.insert(w);
  assert.deepStrictEqual([...t.getWordsWithPrefix('car')].sort(),['car','card','care']);
});
test('count',()=>{
  const t=new Trie();
  for(const w of ['car','card','care','dog'])t.insert(w);
  assert.strictEqual(t.countWordsWithPrefix('car'),3);
});
test('wordBreak',()=>{
  assert.ok(wordBreak('leetcode',['leet','code']));
  assert.ok(wordBreak('applepenapple',['apple','pen']));
  assert.ok(!wordBreak('catsandog',['cats','dog','sand','and','cat']));
});
