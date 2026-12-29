const test = require("node:test");
const assert = require("node:assert/strict");
const {summarize,validate,csvCell,toCSV} = require("../audit.js");
const row = (status, weight=1) => ({id:"C1", control:"Review", status, weight});
test("weighted score excludes pending and N/A", () => {
  assert.deepEqual(summarize([row("pass",5),row("partial",4),row("fail",1),row("pending",5),row("na",3)]),{score:70,completion:66.7,assessedWeight:10,pendingWeight:5,failures:2,notApplicable:1,total:5});
});
test("empty and N/A-only denominators are not zero scores", () => {
  assert.equal(summarize([]).score,null);
  assert.equal(summarize([row("na")]).completion,null);
  assert.equal(summarize([row("pending")]).completion,0);
});
test("invalid import weights, statuses and duplicate IDs are rejected",()=>{
  for(const controls of [[row("pass",0)],[row("invalid")],[row("pass"),row("fail")]]) assert.throws(()=>validate({version:1,controls}));
});
test("valid import sanitizes shape without interpreting HTML",()=>{
  const data=validate({version:1,title:"hello",controls:[{...row("pass"),finding:"<script>",ignored:"private"}]});
  assert.equal(data.controls[0].finding,"<script>");
  assert.equal(data.controls[0].ignored,undefined);
});
test("CSV escapes quote, leading formula and line endings",()=>{
  assert.equal(csvCell('a"b'),'"a""b"');
  assert.equal(csvCell("  =1+1"),'"\'  =1+1"');
  assert.ok(toCSV([{...row("pass"),finding:"a\nb"}]).includes('"a\nb"'));
});
