#!/usr/bin/env node
// Node.js 18+; npm install --no-save --package-lock=false mathjax-full@3.2.2
// Run from repository root: node scripts/validate-mathjax.cjs > mathjax-report.json
'use strict';
const fs = require('node:fs');
const crypto = require('node:crypto');
const {mathjax} = require('mathjax-full/js/mathjax.js');
const {TeX} = require('mathjax-full/js/input/tex.js');
const {SVG} = require('mathjax-full/js/output/svg.js');
const {liteAdaptor} = require('mathjax-full/js/adaptors/liteAdaptor.js');
const {RegisterHTMLHandler} = require('mathjax-full/js/handlers/html.js');
const adaptor = liteAdaptor();
RegisterHTMLHandler(adaptor);
const file = process.argv[2] || 'mathematics/INDEX.md';
const source = fs.readFileSync(file, 'utf8');
const results = [];
function render(tex, display) {
  if (!tex.trim()) throw Error('Empty equation');
  if (/\\operatorname\b|\\_|\\[<>]/.test(tex)) throw Error('Prohibited wiki macro or escape');
  require('mathjax-full/js/input/tex/ams/AmsConfiguration.js');
  const input = new TeX({packages: ['base', 'ams'], formatError: (_jax, err) => { throw err; }});
  const doc = mathjax.document('', {InputJax: input, OutputJax: new SVG({fontCache:'none'})});
  const html = adaptor.outerHTML(doc.convert(tex, {display}));
  if (/data-mjx-error|<merror\b|data-mml-node="merror"/i.test(html) || !/<svg\b/.test(html))
    throw Error('MathJax error or missing SVG');
}
function check(tex, display, line) {
  const row = {line, display, tex, status:'PASS'};
  try { render(tex, display); } catch (e) { row.status='FAIL'; row.error=String(e.message || e); }
  results.push(row);
}
// Positive and negative controls must pass before corpus testing.
render(String.raw`\frac{1}{2}`, true);
for (const bad of ['\\notARealMacroXYZ', '\\frac{1}{', '\\operatorname{rank}']) {
  let rejected = false;
  try { render(bad, true); } catch { rejected = true; }
  if (!rejected) throw Error('Negative control accepted: ' + bad);
}
// Register convention: $$ display delimiters and \( ... \) inline delimiters.
// Scan raw Markdown without rewriting TeX. Ignore fenced and inline code.
const masked = source.replace(/^ {0,3}(```+|~~~+)[^\n]*\n[\s\S]*?^ {0,3}\1[ \t]*$/gm, s => s.replace(/[^\n]/g,' '))
  .replace(/`+[^`\n]+`+/g, s => s.replace(/[^\n]/g,' '));
const tokens = /\$\$|\\\(|\\\)/g;
let open = null;
for (const m of masked.matchAll(tokens)) {
  const line = source.slice(0,m.index).split('\n').length;
  if (!open) {
    if (m[0] === '\\)') { results.push({line,status:'FAIL',error:'Unmatched inline close'}); continue; }
    open = {token:m[0], index:m.index, line};
  } else if ((open.token === '$$' && m[0] === '$$') || (open.token === '\\(' && m[0] === '\\)')) {
    check(source.slice(open.index+2,m.index),open.token==='$$',open.line);
    open=null;
  } else {
    results.push({line,status:'FAIL',error:'Unexpected nested math delimiter'});
  }
}
if (open) results.push({line:open.line,status:'FAIL',error:'Unclosed math delimiter'});
const display = results.filter(r=>r.display===true).length;
const inline = results.filter(r=>r.display===false).length;
const failed = results.filter(r=>r.status==='FAIL').length;
const passed = results.filter(r=>r.status==='PASS').length;
const ok = failed===0 && display>=113;
console.log(JSON.stringify({file,sha256:crypto.createHash('sha256').update(source).digest('hex'),
  node:process.version,mathjax:require('mathjax-full/package.json').version,
  minimumDisplay:113,display,inline,passed,failed,ok,results},null,2));
process.exitCode=ok?0:1;
