import assert from 'node:assert/strict';
import * as api from './src/index.mjs';
assert.deepEqual(api.budget([20,30],49),{size:50,pass:false,excess:1});
assert.ok(api.budget([10],10).pass);
assert.throws(()=>api.budget([-1],1));
