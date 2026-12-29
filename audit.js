/* Audit Toolkit OSS — dependency-free calculation and export functions. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.AuditToolkit = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const STATUSES = ["pending", "pass", "partial", "fail", "na"];
  const fields = ["id","control","weight","status","evidence","finding","owner","due"];
  const str = (value, limit = 2000) => typeof value === "string" ? value.slice(0, limit) : "";
  function validate(data) {
    if (!data || data.version !== 1 || !Array.isArray(data.controls) || data.controls.length > 1000)
      throw new Error("Invalid audit file (expected version 1, up to 1,000 controls).");
    const ids = new Set();
    const controls = data.controls.map((r, i) => {
      if (!r || typeof r !== "object" || typeof r.control !== "string" ||
          !STATUSES.includes(r.status) || !Number.isInteger(r.weight) || r.weight < 1 || r.weight > 5)
        throw new Error("Invalid control at row " + (i + 1) + ".");
      const id = str(r.id, 80) || "C-" + (i + 1);
      if (ids.has(id)) throw new Error("Duplicate control ID: " + id);
      ids.add(id);
      return {id, control:str(r.control), weight:r.weight, status:r.status,
        evidence:str(r.evidence), finding:str(r.finding), owner:str(r.owner,200), due:str(r.due,10)};
    });
    return {version:1, title:str(data.title,200), controls};
  }
  function summarize(controls) {
    let assessed = 0, pending = 0, earned = 0, failures = 0, notApplicable = 0;
    for (const r of controls) {
      if (r.status === "na") { notApplicable++; continue; }
      if (r.status === "pending") { pending += r.weight; continue; }
      assessed += r.weight;
      earned += r.weight * (r.status === "pass" ? 1 : r.status === "partial" ? .5 : 0);
      if (r.status === "fail" || r.status === "partial") failures++;
    }
    const round = n => Math.round(n * 1000) / 10;
    return {score: assessed ? round(earned / assessed) : null,
      completion: assessed + pending ? round(assessed / (assessed + pending)) : null,
      assessedWeight:assessed, pendingWeight:pending, failures, notApplicable, total:controls.length};
  }
  function csvCell(value) {
    let s = String(value ?? "");
    // Neutralize spreadsheet formula injection; raw values remain in JSON.
    if (/^[\s\uFEFF]*[=+\-@]/u.test(s) || /^[\t\r\n]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  }
  function toCSV(controls) {
    return "\uFEFF" + [fields.map(csvCell).join(","), ...controls.map(r => fields.map(f => csvCell(r[f])).join(","))].join("\r\n") + "\r\n";
  }
  return {STATUSES, validate, summarize, csvCell, toCSV};
});
