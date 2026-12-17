# Buffer Scan + Word Hash Map: Top-10 Word Frequency in Node 22, No Split, No Regex

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)](https://make.fun/c/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/txwhoyy/word-frequency-318/rank.svg)](https://make.fun/c/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/txwhoyy/word-frequency-318/reward.svg)](https://make.fun/c/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)

Fastest top-10 word frequency sprint entry, built for the
[make.fun competition](https://make.fun/c/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636).
Source: https://github.com/txwhoyy/word-frequency-318

## Approach

- **Single buffer scan**: the whole input file is read as a `Buffer` and scanned
  byte by byte. Bytes `a-z`/`A-Z` form words (upper case is folded to lower
  case); every other byte is a separator. No `split`, no regex, no intermediate
  token array.
- **Hash map counting**: each word is counted in a `Map<string, number>`.
  Words without upper-case letters are sliced straight from the buffer with
  `buf.toString("ascii", start, end)`; `toLowerCase()` only runs when the word
  actually contained an upper-case byte.
- **Partial top-10 selection**: instead of sorting the whole vocabulary, only
  the best 10 entries are kept, insertion-sorted by count descending and word
  ascending. A word displaces the current 10th entry only when it ranks
  strictly before it, so ties at the cut-off boundary resolve lexicographically.

## I/O contract

- Reads every `*.in` file from `MAKEFUN_INPUT_DIR` (fallback `/input`).
- Writes `<basename>.out` for each into `MAKEFUN_OUTPUT_DIR` (fallback
  `/output`), creating the directory (mode `0755`) if needed; output files are
  mode `0644`.
- Each output line is `<word> <count>`, top 10, count descending, ties broken
  by word ascending.

## Run

```sh
MAKEFUN_INPUT_DIR=/input MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Requires Node 22 (runs TypeScript directly, no build step, no dependencies).

Referral code: `g586rfkm`
