export function match(x, selected, strict) {
  let groups = {};
  for (let s of selected) {
    let [k, v] = JSON.parse(s);
    (groups[k] ??= []).push(v);
  }
  return Object.entries(groups).every(([k, a]) =>
    a[strict ? "every" : "some"]((v) => x.tags?.[k]?.includes(v)),
  );
}
