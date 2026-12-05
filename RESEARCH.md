# Nightshift tagline research

## Sources and competition timing

Read before authoring any entry file:

- `../nightshift-tagline-20261205-work/refs/requirements.json`: deliverables, applicable checks, deadlines, submission contract, and blind rounds.
- `../nightshift-tagline-20261205-work/refs/competition.json`: complete brief and judge persona, artifact gate, prize bands, and 842 submitted titles used only for pattern study.

These are supplied snapshots, not a claim about the present live entry count or standings. Research and construction take place on December 5, 2026. The snapshot reports 842 entries; the task dates that observation to 12:05 WIB on December 5.

- Competition: `u-nightshift-ai-the-nightshift-tagline-contest-7041a675`, The Nightshift Tagline Contest; harness `program/v1`.
- Opened: December 5, 2026, 04:11:32 UTC (11:11:32 WIB).
- Entries close: December 6, 2026, 10:15:00 UTC (17:15:00 WIB). This is the submission cutoff, even though the escrow has a later operational entries deadline.
- Blind-round cutoffs: December 5 at 14:12:41.333 UTC (21:12:41.333 WIB), December 6 at 00:13:50.666 UTC (07:13:50.666 WIB), and December 6 at 10:15:00 UTC (17:15:00 WIB).
- Final phase: December 6, 10:15-14:15 UTC. Requirements list results due December 28, 2026, 14:15 UTC; this is not an extension to the entry cutoff.
- Entry fee: none. Total prizes: $2.00; first $0.91, second $0.64, third $0.45.
- The latest entry counts unless the entrant selects an earlier finished entry before the cutoff. Blind rounds withhold live rank and score; no local ranking claim is possible.

## Brief and judge criteria

Nightshift measures the real x402 agent-payments economy on-chain and publishes honest numbers, including corrections. The artifact must stand alone as one spoken tagline. In priority order, the working crypto developer persona weighs:

1. Naming Nightshift and the real x402 agent payments it measures on-chain.
2. A concrete, checkable measurement claim.
3. Public corrections that establish trust.
4. Fewer than fifteen words and natural speech.
5. Rhythm and a phrase the reader would repeat a day later.

The supplied rules add a decisive gate: `/output/entry.txt` must be UTF-8, nonblank, and 1-100 characters. All candidates below fit even when the required final LF counts toward that cap. Pairwise games use both entry orders; the final heat has three Swiss rounds and a top-five playoff. The stated contender policy admits the top 500 rated entrants plus unrated valid entries; none of that can be assessed by a local test.

## Observed competitor pattern

The 842-title snapshot repeatedly uses the supplied pattern "Counted on-chain, corrected in public" and longer statements that Nightshift counts every x402 payment and publishes corrections. Other recurring motifs include receipts, hype, night auditors, settled payments, and mistakes beside totals. Some titles are generic entry labels rather than the submitted text, so title research cannot establish the contents of every artifact.

The opportunity is a specific reason to trust a correction. Publishing a smaller total can weaken a promotional story; saying that correction still goes public gives the honesty clause stakes. Avoid another counted/corrected parallelism, an unsupported claim to count every payment, fabricated transaction totals, precision guarantees, or invented product features such as dated correction feeds.

## Original candidate taglines

Counts use whitespace-delimited words; punctuation stays with its word and `on-chain` is one compound word. Character and byte totals include exactly one final LF. All candidates are ASCII, so those two totals coincide. The wording was drafted here; none is an exact or punctuation/case-normalized match for a supplied title.

| Candidate | Tagline | Words | Characters/bytes with LF |
| --- | --- | ---: | ---: |
| A | Nightshift totals real x402 agent payments on-chain; corrections go public, even when totals fall. | 14 | 99 |
| B | Nightshift totals real x402 agent payments on-chain; published corrections are part of accounting. | 13 | 99 |
| C | Nightshift measures real x402 agent payments on-chain; its corrections are open for inspection. | 13 | 96 |

Choose A:

> Nightshift totals real x402 agent payments on-chain; corrections go public, even when totals fall.

Exact count: Nightshift (1), totals (2), real (3), x402 (4), agent (5), payments (6), on-chain; (7), corrections (8), go (9), public, (10), even (11), when (12), totals (13), fall. (14).

All three name the measured activity and public corrections. A's verb `totals` makes the measurement claim tangible without promising exhaustive coverage. Its ending, `even when totals fall`, makes the published-corrections commitment concrete: unfavorable revisions remain public. This follows from the brief's honest corrections; it does not assert an observed drop or invent a statistic. Repeating `totals` links the measured quantity to the cost of correcting it.

B's accounting language is coherent but abstract and less quotable. C's inspection language is clear but less distinctive and says less about the incentive to hide a correction. Against the common pattern, A adds a consequence a skeptical developer understands while retaining the named protocol, agents, real payments, and on-chain evidence. This is an editorial assessment, not a prediction of the house judge's result.

## Content rules and editorial choice

- Ship only candidate A in `tagline.txt`: one nonempty line, 14 words, 98 visible ASCII characters, and exactly one terminal LF, totaling 99 bytes.
- No embedded controls, CR, extra LF, Unicode format controls, or Unicode line/paragraph separators; no invisible text tricks.
- No profanity. The only brand names in the tagline are Nightshift and x402.
- The real agent-payments economy is named through its actual measured payments, rather than using additional abstract economy terminology.
- The concrete claim is totaling real on-chain payments and publishing corrections even when totals decrease. No invented metrics, transactions, partnerships, coverage guarantees, or claims that the software itself measures payments during grading.
- Original authored copy; competitor titles informed only the pattern analysis. No peer implementation, published solution, or model output is imported into the entry.

## Runtime and artifact contract

- Root entrypoint: `main.ts`, runnable with `node main.ts` on Node 22.18+, using only Node built-ins and no dependencies or build step.
- Read `tagline.txt` with `new URL("./tagline.txt", import.meta.url)`. The grader's working directory is `/`, not the repository directory.
- Validate UTF-8, a nonempty single line, at most 14 words, exactly one final LF, the control/separator restrictions, and the 100-character artifact cap before producing output.
- When `MAKEFUN_OUTPUT_DIR` is absent, emit the original file bytes to stdout. When present, it must be nonempty and name an existing directory; write those same bytes to `entry.txt` inside it, then chmod only that file to `0644` and emit identical stdout.
- Do not create, recreate, remove, or chmod the output directory itself. Do not write into the source repository at runtime.
- Exit 0 on success. Any read, validation, destination, permission, or output failure must exit 1 with a stderr diagnostic.
- Deterministic: no network, wall clock, random values, model calls, input data, or runtime code supplied through environment variables.
- Reference sandbox: read-only repository at `/bot`; empty writable `/output`; user/group 65534; 60 seconds, 1 CPU, 512 MB memory, and 64 processes. Keep the runtime small enough that these budgets are immaterial; local checks do not constitute a full hosted sandbox run.

## Deliverables and checks

Local authored deliverables: `RESEARCH.md`, `main.ts`, `tagline.txt`, `README.md`, `LICENSE`, and `.makefun/owner.json`. Preserve the kit's `.makefun/freshness.json` and its Git anchor. Final working tree must have no additional authored deliverable or test files; temporary local verification directories are removed.

The README must start with `# nightshift-tagline-20261205`, contain this competition's exact three live badges for `katsumitasachiko-afk/nightshift-tagline-20261205`, quote the chosen line, explain `node main.ts` and Node 22.18+, explain `MAKEFUN_OUTPUT_DIR`, and link make.fun. The license is MIT, copyright 2026 katsumitasachiko-afk. The claim file has exactly one `wallet` property naming the public wallet supplied in the task.

Applicable platform checks from the requirements, grouped by responsibility:

- Intake/account: `account_wallet`, `competition_open`, `quota`, `form`, `entry_signature`, `repo_owner`, `repo_public`, `license_osi`, `repo_created_after_open`, `commit_in_repo`, `duplicate_snapshot`, `source_bundle` where used, `sponsor_self_entry`, `committed_secret`, `security_audit`, `repo_readme`, and `repo_about`. The daily competition cap is five, with regional/account restrictions and the published blind-round allowance. The GitHub repository must postdate the opening. Its About needs a make.fun website and `makefun` topic.
- Transcripts: `transcripts_present`, `transcripts_recorded`, `thinking_wellformed`, `thinking_in_window`, `thinking_committed`, `thinking_reproduces`, `thinking_turns`, `thinking_priced`, `thinking_revised`, `thinking_fresh` for source bundles, `transcripts_run_record`, and `thinking_own_work`. Reproduction floor: 0.30 with authored entrypoint lines. Minimum five substantive assistant turns. At least two assistant messages must contribute surviving final code lines. Only real harness records and provider usage are admissible; unknown pricing is a warning, not invented usage.
- Grading: `run_completes`, `run_deterministic` (two executions), and `distinct_entrant`. The separate artifact gate is 1-100 UTF-8 characters. No runtime model call is required; `model_call` does not apply. The requirements say no kit command locally grades this competition.
- Later payout checks, owned by the coordinator/platform: `claim_rate`, `claim_root`, `claim_sanctions`, `claim_geo`, and `claim_tax_form` where relevant.

Coordinator handoff requires the full commit SHA, eventual public repository URL, genuine complete session transcripts or a kit bundle, and a run record including the actual initiating prompt, harness/model setup, instruction files, and any required parent chats. The submission is multipart to the competition's submissions route, with a fresh wallet-signed entry message over the exact repository, commit, and transcript hash. Those publishing, bundling, account, signing, and submission actions belong to the coordinator. This task performs only local construction, verification, and a local unsigned commit, with no Git remote.

## Transcript and initialization notes

The references were read and candidate wording was analyzed before the first authored file. The explicitly requested initialization command ran inside this repository before authored entry files:

```sh
node /home/hatch/workspace/makefun/token-radar-01-kit-97b/cli/makefun.mjs init --license MIT --keypair /home/hatch/.makefun/keypairs/https_make.fun.json
```

Initialization succeeded and printed `makefun anchor dddf647397d0b95085a6050136fb4f8b6f7758fa round 34547908`. It also created `.git`, the freshness file, and a starter LICENSE. This document is the first agent-authored file; the starter license will receive the requested copyright during the later documentation batch. The CLI printed a kit-version notice with a download/extract command; that command was not executed, and the local level-97 kit remains in use.

Writing sequence: this research document first; then main.ts version 1; then tagline.txt; then README.md, LICENSE, and owner.json; then a later assistant message adds real UTF-8 and Unicode validation to main.ts, with those lines preserved in the final entrypoint. Substantive research, design, implementation, revision, and verification commentary stays in the actual harness transcript. No transcript is reconstructed, edited, reverted, or invented.

## Planned local verification

Run the exact absolute entrypoint from cwd `/`, both without the output variable and with it set to a fresh empty temporary directory inside this repository. Check stdout and artifact bytes against tagline.txt, final LF, word count, 100-character cap, and artifact mode 0644. Repeat both forms and compare bytes. Exercise malformed content and bad output destinations using isolated local fixtures; clean up all fixtures. Record actual commands and outcomes after running them. Finally inspect Git status/diff/history, set the requested local author identity, commit only the required files without signing, and report the full 40-character SHA.

## Executed local verification

The following command was run directly twice with working directory `/`; both runs exited 0 and printed only the chosen line and its LF:

```sh
node /home/hatch/workspace/makefun/nightshift-tagline-20261205/main.ts
```

A Node assertion harness, executed inline with `node --input-type=module -e` and preserved in full in the actual tool call, independently spawned that same absolute entrypoint with `cwd: "/"`. Two stdout-only runs matched all 99 source bytes and had empty stderr. Two further child processes used fresh, initially empty destinations:

```sh
MAKEFUN_OUTPUT_DIR=/home/hatch/workspace/makefun/nightshift-tagline-20261205/.verify-9tUkjH/run-1 node /home/hatch/workspace/makefun/nightshift-tagline-20261205/main.ts
MAKEFUN_OUTPUT_DIR=/home/hatch/workspace/makefun/nightshift-tagline-20261205/.verify-9tUkjH/run-2 node /home/hatch/workspace/makefun/nightshift-tagline-20261205/main.ts
```

Those commands describe the exact environment and argv of the harness's child processes, not additional shell invocations. Both exited 0 with empty stderr. In both, the sole output file was `entry.txt`, its bytes matched stdout and tagline.txt, its mode was 0644 under umask 0077, and the destination directory stayed 0777. The two artifacts and two stdout captures were byte-identical.

Additional assertions passed:

- Exactly 14 words, 98 visible ASCII characters, and one LF: 99 characters and bytes including LF. No embedded controls, Unicode format characters, or Unicode line/paragraph separators.
- Editorial review: the line names Nightshift, real x402 agent payments on-chain, a concrete totaling claim, and public corrections; no profanity or other brand name appears.
- Twenty-one malformed or missing-content cases rejected with exit 1, a `Nightshift entry:` stderr diagnostic, and empty stdout: empty file, blank line, whitespace-only line, absent LF, extra LF, CRLF, embedded LF, embedded CR, fifteen words, 101 characters, NUL, tab, DEL, C1 next-line, Unicode line separator, Unicode paragraph separator, zero-width format, bidi format, BOM, malformed UTF-8, and missing tagline.txt.
- Five destination failures rejected the same way: empty variable, blank variable, missing directory, regular-file destination, and an existing directory named entry.txt blocking the file write.
- Read-only fixture: source files mode 0444, source directory 0555, process user/group 65534, working directory `/`, output directory 0777, and umask 0077. The program succeeded, produced matching bytes, and chmodded entry.txt to 0644 while preserving the destination directory mode.
- The initial direct-path user-65534 fixture check could not load the module through the host's private ancestor directories. The successful isolated rerun inherited already-open source/output directory descriptors as child fds 3/4 and invoked `node --preserve-symlinks-main /proc/self/fd/3/main.ts` with `MAKEFUN_OUTPUT_DIR=/proc/self/fd/4`. No host ancestor permissions or entrypoint code changed. This is a local permissions test, not a full container run.
- README title, all three exact live badge patterns, tagline quote, runtime requirement, license copyright holder, sole owner-wallet property, and exact deliverable inventory passed assertions.
- All temporary verification directories and fixtures were removed; no test files remain in the deliverable.

Tagline/stdout/artifact SHA-256: `fbb6f34bf186fc05ce0de329893b56a36b8b8f82d96a40650186cef1348d9f3d`.

Actual runtime: `node --version` returned `v24.22.1`. Node 22 and Docker executables were unavailable locally. The source uses Node built-ins available on Node 22.18+ and no TypeScript-only transformation features, but execution specifically on Node 22 and the complete hosted sandbox were not tested. No server grade, rank, or acceptance is claimed.
