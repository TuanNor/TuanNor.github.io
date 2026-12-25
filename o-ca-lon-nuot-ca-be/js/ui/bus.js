// Đường dây nói chuyện giữa sân khấu, giao diện và tiếng.
export function taoBus() {
  const n = {};
  return {
    nghe(ten, f) { (n[ten] = n[ten] || []).push(f); return () => { n[ten] = n[ten].filter(x => x !== f); }; },
    phat(ten, d) { for (const f of n[ten] || []) f(d); },
  };
}
