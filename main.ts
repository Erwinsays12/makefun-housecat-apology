// Sincerely Not Sorry: A Housecat's One-Line Apology
// Writes the housecat's shameless one-line apology to /output/entry.txt.
//
// The line is the champion of a 12-candidate internal tournament judged
// against the competition rubric (see candidates-housecat-apology.md):
// one single sentence, unapologetic, feline logic, joke lands in the last
// few words — the cat regrets nothing except losing its coffee to the
// keyboard, and now faces the indignity of drinking like a dog.

import { mkdirSync, writeFileSync } from "node:fs";

const APOLOGY =
  "I regret nothing, except that the coffee is in your keyboard now and I have to drink from the toilet like some kind of dog.";

function main(): void {
  const text = APOLOGY.trim();

  // Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
  // not only white space, and a single sentence.
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry is ${text.length} characters, must be 1-200`);
  }
  const sentences = text.split(/[.!?]+/).filter((part) => part.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`entry must be one sentence, found ${sentences.length}`);
  }
  if (!/keyboard/i.test(text) || !/coffee/i.test(text)) {
    throw new Error("entry must apologise for the coffee on the keyboard");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(`wrote /output/entry.txt (${text.length} characters)`);
}

main();
