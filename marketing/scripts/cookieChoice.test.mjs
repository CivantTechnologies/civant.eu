import { test } from "node:test";
import assert from "node:assert/strict";
import {
  consentKey, decodeChoice, encodeChoice, maxAge, previewPolicy, testMeasurementEnabled, testPreference, testVisit,
} from "../lib/consent.ts";

const t = Date.UTC(2026, 11, 31, 21, 0);
const all = {analytics:true, advertising:true};
for (const analytics of [false,true]) for (const advertising of [false,true]) {
  test("Preview policy keeps permissions independent ("+analytics+", "+advertising+")",()=>{
    const raw = encodeChoice({analytics,advertising}, t);
    assert.deepEqual(previewPolicy(raw,t), {
      analytics_storage: analytics?"granted":"denied", ad_storage: advertising?"granted":"denied",
      ad_user_data:"denied", ad_personalization:"denied", vendors:[],
    });
  });
}
test("Consent expires at 180 days without a sliding renewal",()=>{
  const raw = encodeChoice(all,t);
  assert.equal(maxAge,180*86400000);
  assert.equal(decodeChoice(raw,t+maxAge-1).savedAt,t);
  assert.equal(decodeChoice(raw,t+maxAge),null);
  assert.equal(decodeChoice(raw,t-1),null);
});
test("Malformed, old, ambiguous or incomplete choices cannot enable either purpose",()=>{
  const raw=encodeChoice(all,t);
  for(const item of [null,"","yes","{",raw.replace("true","1"),raw.replace("preview-1","preview-0"),
    raw.replace("true",'"true"'), raw.slice(0,-1)+',"analytics":false}',raw.slice(0,-1)+',"extra":1}',
    raw.replace(',"advertising":true',''),encodeChoice(all,t+0.5),encodeChoice(all,0),"x".repeat(201)]) {
    assert.equal(decodeChoice(item,t),null);
    assert.deepEqual(previewPolicy(item,t),previewPolicy(null,t));
  }
});
test("Only a tab opt-in bound to the active analytics choice permits a count",()=>{
  const storage=new Map([["civant.walkthrough.pending","keep"],["civant.review.standard.pending.v1","keep"]]);
  const raw=encodeChoice(all,Date.now()-50);
  let current=raw;
  const local=Object.getOwnPropertyDescriptor(globalThis,"localStorage");
  const session=Object.getOwnPropertyDescriptor(globalThis,"sessionStorage");
  try{
    Object.defineProperty(globalThis,"localStorage",{configurable:true,value:{getItem:k=>k===consentKey?current:null}});
    Object.defineProperty(globalThis,"sessionStorage",{configurable:true,value:{
      getItem:k=>storage.get(k)??null,removeItem:k=>storage.delete(k)
    }});
    for(const obsolete of ["yes",null,encodeChoice(all,Date.now()-200)]){
      storage.set(testPreference,obsolete);storage.set(testVisit,"old");
      assert.equal(testMeasurementEnabled(),false);assert.equal(storage.has(testVisit),false);
    }
    storage.set(testPreference,raw);
    assert.equal(testMeasurementEnabled(),true);
    current=encodeChoice({analytics:false,advertising:true});
    assert.equal(testMeasurementEnabled(),false);
    storage.set(testPreference,current);
    assert.equal(testMeasurementEnabled(),false);
    assert.equal(storage.size,2);
    Object.defineProperty(globalThis,"localStorage",{configurable:true,get(){throw new Error("blocked");}});
    assert.equal(testMeasurementEnabled(),false);
  }finally{
    if(local)Object.defineProperty(globalThis,"localStorage",local);else delete globalThis.localStorage;
    if(session)Object.defineProperty(globalThis,"sessionStorage",session);else delete globalThis.sessionStorage;
  }
});
