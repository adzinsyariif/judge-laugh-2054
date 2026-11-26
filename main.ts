// Make the Judge Laugh in One Line — entry program (Node 22, program/v1).
// Writes the one-liner to /output/entry.txt for the sealed gate + judge.
// Final: "has a therapist too" — the plant already got help (escalation),
// and "too" quietly puts the narrator in therapy as well; punch lands last.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I bought a plant to prove I could keep something alive. It now has a therapist too.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
