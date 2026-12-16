#!/bin/bash
set -e
mkdir -p .test-results
for mode in mobile desktop; do
  extra=()
  if [ "$mode" = desktop ]; then extra+=(--preset=desktop); fi
  ./node_modules/.bin/lighthouse "${URL:-http://127.0.0.1:3128/}" --chrome-flags="--headless --disable-dev-shm-usage --enable-unsafe-swiftshader" --only-categories=performance,accessibility --quiet --output=json --output-path=".test-results/$mode.json" "${extra[@]}"
  node -e 'const r=require("./.test-results/"+process.argv[1]+".json");console.log(process.argv[1],Object.fromEntries(Object.entries(r.categories).map(([k,v])=>[k,v.score])),...["largest-contentful-paint","total-blocking-time","cumulative-layout-shift"].map(k=>r.audits[k].displayValue));console.log(r.categories.accessibility.auditRefs.filter(a=>r.audits[a.id]?.score===0).map(a=>a.id))' "$mode"
done
