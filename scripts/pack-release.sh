#!/usr/bin/env bash
set -euo pipefail
out="$1"
sha="$2"
[[ "$sha" =~ ^[0-9a-f]{40}$ && "$(git rev-parse HEAD)" == "$sha" ]]
jq -e '.components|length==7' release-plan.json >/dev/null
version="$(jq -er '.version|select(test("^[0-9]+\\.[0-9]+\\.[0-9]+$"))' release-plan.json)"
mkdir -p "$out"/suite
while IFS=$'\t' read -r slug export_name; do
  [[ "$slug" =~ ^[a-z][a-z0-9-]+$ && "$export_name" =~ ^[A-Za-z][A-Za-z0-9]*$ ]]
  expected="@brajesh31-dev/$slug"
  jq -e --arg name "$expected" --arg ver "$version" '.name==$name and .version==$ver and .publishConfig.registry=="https://npm.pkg.github.com"' "$slug/package.json" >/dev/null
  target="$out/$slug";mkdir -p "$target"
  npm pack "./$slug" --ignore-scripts --pack-destination "$target" >/dev/null
  filename="brajesh31-dev-$slug-$version.tgz"
  tar -tzf "$target/$filename"|grep -Fx 'package/index.js'
  tar -tzf "$target/$filename"|grep -Fx 'package/LICENSE'
  sandbox="$(mktemp -d)"
  printf '%s\n' '{"name":"pocketfold-consumer","private":true,"type":"module"}' > "$sandbox/package.json"
  (
    cd "$sandbox"
    npm install "$target/$filename" --offline --ignore-scripts --no-audit --no-fund --no-package-lock
    SPEC="$expected" CLASS_NAME="$export_name" node --input-type=module -e 'const m=await import(process.env.SPEC); if(typeof m[process.env.CLASS_NAME]!=="function")throw Error("missing public export")'
  )
  (cd "$target" && sha256sum "$filename" > SHA256SUMS.txt)
  cp "$target/$filename" "$out/suite/"
done < <(jq -r '.components[]|[.slug,.class]|@tsv' release-plan.json)
GITHUB_SHA="$sha" npm run build
git archive --format=zip --prefix="pocketfold-ui-$version/" --output="$out/suite/pocketfold-ui-$version-source.zip" "$sha"
python3 - "$out/suite/pocketfold-ui-$version-static.zip" <<'PY'
import pathlib,sys,zipfile
root=pathlib.Path('dist')
with zipfile.ZipFile(sys.argv[1],'w',compression=zipfile.ZIP_DEFLATED,compresslevel=9) as out:
    for f in sorted(root.rglob('*')):
        if f.is_file():
            entry=zipfile.ZipInfo(f.relative_to(root).as_posix(),(2026,12,16,0,0,0))
            entry.compress_type=zipfile.ZIP_DEFLATED
            entry.external_attr=0o100644<<16
            out.writestr(entry,f.read_bytes(),compress_type=zipfile.ZIP_DEFLATED,compresslevel=9)
PY
(cd "$out/suite" && sha256sum -- *.tgz *.zip > SHA256SUMS.txt && sha256sum -c SHA256SUMS.txt)
