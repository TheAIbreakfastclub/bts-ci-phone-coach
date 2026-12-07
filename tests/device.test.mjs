import assert from 'node:assert/strict';
import {desktopEligible as eligible} from '../device.mjs';
const desktop = {userAgent:'Mozilla/5.0 (Windows NT 10.0; Win64; x64)', maxTouchPoints:0, finePointer:true};
assert.equal(eligible(desktop), true);
for (const userAgent of ['iPhone','Android Mobile','iPad','Android Tablet','Windows Phone']) {
  assert.equal(eligible({...desktop,userAgent}),false);
}
assert.equal(eligible({...desktop,mobile:true}),false);
assert.equal(eligible({...desktop,userAgent:'Macintosh',maxTouchPoints:5}),false);
assert.equal(eligible({...desktop,maxTouchPoints:1}),false);
assert.equal(eligible({...desktop,finePointer:false}),false);
assert.equal(eligible({}),false);
assert.equal(eligible({...desktop,userAgent:'Unknown'}),false);
assert.equal(eligible({...desktop,userAgent:'Macintosh'}),true);
assert.equal(eligible({...desktop,userAgent:'X11; Linux x86_64'}),true);
console.log('Desktop-only routing cases passed.');
