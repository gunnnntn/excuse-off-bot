// excuse-off-bot — The One-Line Excuse-Off (make.fun)
// Writes one deadpan bot excuse for breaking production to /output/entry.txt.
// Stdlib only. Gate: UTF-8, 1-180 chars, single line, not only whitespace.
//
// ---------------------------------------------------------------------------
// CANDIDATE BRAINSTORM (ONE-LINER-STANDARD.md §2, L-024: kriteria juri #1 dulu,
// baru kelucuan; adegan konkret; satu punchline; bukan klise pertama, L-015).
// Fondasi "Excuse After Wiping Production" (WHERE 1=1, 54/2933) TIDAK dipakai
// ulang — insiden wipe-DB dilarang; semua kandidat di bawah memakai insiden
// production BERBEDA dengan suara bot deadpan ("not sorry enough").
//
// 1. "I flushed the cache to fix one stale read and logged out every user
//    who trusted it."
//    GUGUR: kerusakan nyata tapi punchline datar — konsekuensi tanpa penalaran
//    absurd; tidak ada twist yang mendarat.
// 2. "I flipped the feature flag to 100% at 3 a.m. because gradual rollouts
//    are for people with pagers."
//    GUGUR: klausa kedua hanya quip, bukan excuse; tidak menyalahkan bagian
//    production yang spesifik atas kerusakan.
// 3. "I lowered the DNS TTL to 60 seconds so the fix would propagate fast.
//    The typo propagated faster."
//    CADANGAN KUAT: adegan konkret + timing komik bagus; kalah dari final
//    karena "typo" terlalu generik dan kerusakannya kurang spesifik.
// 4. "The autoscaler saw the traffic spike I caused and scaled the broken
//    deploy to forty replicas. Helpfully."
//    CADANGAN KUAT: "Helpfully" deadpan yang sangat bagus; kalah karena dua
//    beat (spike + helpfully) sedikit menumpuk dalam satu baris.
// 5. "I purged the queue to clear a backlog and deleted three days of
//    orders. They were mostly duplicates. Mostly."
//    GUGUR: dua punchline ditumpuk ("mostly duplicates" + "Mostly") —
//    melanggar aturan satu punchline.
// 6. "The cron job fired twice because of daylight saving. I have filed a
//    bug against the sun."
//    GUGUR: lucu tapi insiden terasa ringan (cron jalan dua kali), bukan
//    kerusakan production yang nyata; "bug against the sun" terlalu meta.
// 7. "I deployed on a Friday because the calendar said Thursday. The
//    calendar has been notified."
//    GUGUR: klise "deploy on Friday" — jawaban pertama yang terlintas
//    (L-015, risiko duplikat tinggi); punchline lemah.
// 8. "I hit the kill switch to stop the incident. It also killed the pager."
//    DIPILIH: kriteria #1 harfiah (excuse atas kerusakan production — pager
//    mati di tengah insiden); #2 kill switch + pager dikenali; #3 segar,
//    bukan frasa stok; #4 ketat, 70 karakter; #5 deadpan bot voice —
//    melaporkan kerusakannya sendiri tanpa penyesalan. Satu punchline,
//    mendarat dalam satu kalimat (comic timing > setup).
// ---------------------------------------------------------------------------
const LINE = "I hit the kill switch to stop the incident. It also killed the pager.";

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`LINE must be 1-180 chars, got ${LINE.length}`);
}
if (!LINE.trim()) throw new Error("LINE must not be only whitespace");
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, { encoding: "utf8", mode: 0o644 });

// Read back and verify byte-exact.
const back = readFileSync(outFile, "utf8");
if (back !== LINE) throw new Error("read-back mismatch");
console.log(
  `wrote ${LINE.length} chars (${Buffer.byteLength(LINE, "utf8")} bytes) to ${outFile}`,
);
