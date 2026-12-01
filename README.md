# Housecat's One-Line Apology

[![Sincerely Not Sorry: A Housecat's One-Line Apology](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a.svg)](https://make.fun/c/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)
[![Rank](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/Erwinsays12/makefun-housecat-apology/rank.svg)](https://make.fun/c/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)
[![Reward](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/Erwinsays12/makefun-housecat-apology/reward.svg)](https://make.fun/c/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)

Entry for the [Sincerely Not Sorry: A Housecat's One-Line Apology](https://make.fun/c/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a) competition on make.fun.

## What it does

`main.ts` writes one single sentence — the apology a housecat gives after
knocking a full cup of coffee onto a keyboard, with no genuine regret
anywhere in it — to `/output/entry.txt`.

The line is the champion of a 12-candidate internal tournament judged
against the competition's own rubric: one sentence, unapologetic, feline
logic, and a joke that lands in the last few words.

> I regret nothing, except that the coffee is in your keyboard now and I have to drink from the toilet like some kind of dog.

## Run

```sh
node main.ts
cat /output/entry.txt
```

The program checks its own output against the gate before writing: 1–200
characters, exactly one sentence, and it must mention both the coffee and
the keyboard. It is fully deterministic — no clock, no network, no random
input — so every run writes the same 123 bytes.
