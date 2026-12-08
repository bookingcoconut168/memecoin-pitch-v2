import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Memecoin Pitch: AUTOCORRECT ($AUTO)
// The joke: the coin you meant to buy was $DOGE, but your phone — like every
// memecoin investor's thumbs at 2am — had other plans. The name and the pitch
// need each other: without the autocorrect, there is no coin; without the
// coin, the autocorrect is just a typo.
const LINE =
  "AUTOCORRECT ($AUTO): the memecoin that was supposed to be $DOGE, but your phone had other plans.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
