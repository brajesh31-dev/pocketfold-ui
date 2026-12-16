#!/usr/bin/env bash
set -euo pipefail
out="$1"
sha="$2"
registry=https://npm.pkg.github.com
version="$(jq -er '.version|select(test("^[0-9]+\\.[0-9]+\\.[0-9]+$"))' release-plan.json)"
[[ "$sha" =~ ^[0-9a-f]{40}$ && "$(git rev-parse HEAD)" == "$sha" ]]
check_archive(){
  local tag="$1" folder="$2" check
  [[ "$(gh api "repos/$GITHUB_REPOSITORY/git/ref/tags/$tag" --jq .object.sha)" == "$sha" ]]
  check="$(mktemp -d)"
  gh release download "$tag" --dir "$check"
  (cd "$check" && sha256sum -c SHA256SUMS.txt)
  cmp "$check/SHA256SUMS.txt" "$folder/SHA256SUMS.txt"
  for asset in "$folder"/*; do cmp "$asset" "$check/${asset##*/}";done
}
publish(){
  local tag="$1" folder="$2" title="$3" latest="$4" notes="$5"
  if ! gh release view "$tag" >/dev/null 2>&1; then
    gh release create "$tag" "$folder"/* --target "$sha" --title "$title" --latest="$latest" --notes "$notes"
  fi
  check_archive "$tag" "$folder"
}
while IFS=$'\t' read -r slug title; do
  [[ "$slug" =~ ^[a-z][a-z0-9-]+$ ]]
  name="@brajesh31-dev/$slug"
  filename="brajesh31-dev-$slug-$version.tgz"
  archive="$out/$slug/$filename"
  (cd "$out/$slug" && sha256sum -c SHA256SUMS.txt)
  expected="sha512-$(openssl dgst -sha512 -binary "$archive" | base64 -w0)"
  if ! seen="$(npm view "$name@$version" dist.integrity --registry="$registry" 2> "$RUNNER_TEMP/pocketfold-npm-view.txt")"; then
    grep -q E404 "$RUNNER_TEMP/pocketfold-npm-view.txt" || { cat "$RUNNER_TEMP/pocketfold-npm-view.txt" >&2; exit 1; }
    npm publish "$archive" --registry="$registry" --ignore-scripts
  else
    [[ "$seen" == "$expected" ]] || { echo "Existing package integrity mismatch: $name@$version" >&2; exit 1; }
  fi
  seen=""
  for attempt in 1 2 3 4 5 6; do
    seen="$(npm view "$name@$version" dist.integrity --registry="$registry" 2>/dev/null || true)"
    [[ "$seen" != "$expected" ]] || break
    sleep 5
  done
  [[ "$seen" == "$expected" ]]
  publish "$slug-v$version" "$out/$slug" "$title v$version" false "Verified GitHub Packages install: npm install $name@$version (GitHub Packages configuration required). The attached tarball is the same archive. SHA: $sha."
done < <(jq -r '.components[]|[.slug,.title]|@tsv' release-plan.json)
publish "v$version" "$out/suite" "Pocketfold UI v$version · Seven paper studies" true "Complete seven-component release. Assets include seven standalone package archives, a reusable source starter, the ready-to-serve static website, and SHA-256 checksums. Verified source: $sha. Public npmjs.com was not published."
