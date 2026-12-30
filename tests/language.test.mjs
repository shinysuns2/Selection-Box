import { test } from 'node:test';
import assert from 'node:assert/strict';
import handler from '../api/language.js';
for(const [country,browser,expected] of [
  ['KR','en','ko'],['JP','ko','ja'],['US','ja','en'],['','ja-JP,ko;q=.6','ja'],
  ['XX','ko;q=0,en;q=.6','en'],['ZZ','fr,ko','ko'],['','de','en']
]) test('Selection Box language '+country+' '+browser,()=>{
  const res={setHeader(k,v){this[k]=v}, status(code){this.code=code;return this},json(body){this.body=body}};
  handler({method:'GET',headers:{'x-vercel-ip-country':country,'accept-language':browser}},res);
  assert.match(res['Cache-Control'],/no-store/);
  assert.equal(res.code,200);
  assert.deepEqual(res.body,{language:expected});
});
