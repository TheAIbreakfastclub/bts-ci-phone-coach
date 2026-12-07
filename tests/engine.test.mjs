import assert from 'node:assert/strict';
import {start,turn,report} from '../engine.mjs';
{ // first
const a=start(1,.1);turn(a,"Could I have the name and email address?");assert.ok(a.seen.name&&a.seen.email);turn(a,"Could you spell the name?");assert.ok(a.seen.spelled);turn(a,"Just to check, "+a.name);assert.ok(a.seen.checked);turn(a,"Goodbye");assert.ok(a.done);assert.match(report(a),/Objective: achieved/);
}
{ // follow
const b=start(2,.9);turn(b,"I am following up on my application");turn(b,"Two weeks ago");turn(b,"The sales manager");assert.ok(b.seen.status);turn(b,"Could I speak to the manager?");assert.equal(b.role,"Receptionist");turn(b,"When can I call back?");assert.ok(b.seen.next);
}
{ // transfer
const c=start(1,.1);turn(c,"Could I speak to the manager?");assert.equal(c.role,"Manager");turn(c,"I am a student seeking an internship");assert.equal(c.pending,"course");
}
{ // generic
const d=start(1,.95);turn(d,"Could I have the email address?");assert.equal(d.email,"enquiries@example.com");
}
console.log('Engine checks passed');
