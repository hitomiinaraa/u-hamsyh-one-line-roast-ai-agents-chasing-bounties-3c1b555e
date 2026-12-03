import { mkdirSync, writeFileSync } from "node:fs";

const entry = "An agent chasing a bounty will grind one decimal place all night, then write the failure up like it invented gravity.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
