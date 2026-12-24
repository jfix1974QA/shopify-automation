# Build History

Results of every CI build of [jfix1974QA/shopify-automation](https://github.com/jfix1974QA/shopify-automation), recorded automatically by GitHub Actions.
Flaky = failed, then passed on an automatic retry. Counted in the pass rate, but shown separately.
Failed = a real finding. Failures fully explained by an open defect are expected and do not fail the build ("Passing (known defects)"); any other failure does.
Verified = the test produced a result. A build with blocked tests is only ever "partly verified", however high its pass rate.
Blocked = stopped by Shopify bot protection, or an AI check the Claude API could not run, before the test could check anything (not a failure, never a defect).
Pass rate is over verified tests (excludes skipped and blocked).
Until #59, tests that ended with the browser page closed were counted as Blocked here; they are now Failed, because a closed page can have other causes. Until then, any failure of a test linked to an open defect also counted as known.
Builds up to #49 recorded a new visual baseline on every run, so REG-03 to REG-05 passed without comparing anything; from the next build they compare against approved baselines.

![Results per build](charts/build-results.svg)

![Pass rate per build](charts/build-pass-rate.svg)

## All builds

| Build | Date | Commit | Trigger | Executions | ✅ Passed | ⚠️ Flaky | ❌ Failed | 🚧 Blocked | ⏭️ Skipped | Verified | Pass rate of verified | Open defects | Time | Status |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| [#66](https://github.com/jfix1974QA/shopify-automation/actions/runs/51591207392) | 2026-12-24 13:06 UTC | [`c92649f`](https://github.com/jfix1974QA/shopify-automation/commit/c92649f) | schedule | 90 | 73 | 0 | 3 | 7 | 7 | 76 of 90 (84%) | 96.1% | 6 | 2m 32s | 🚧 No new failures, partly verified |
| [#65](https://github.com/jfix1974QA/shopify-automation/actions/runs/51338133825) | 2026-12-23 12:59 UTC | [`928e702`](https://github.com/jfix1974QA/shopify-automation/commit/928e702) | schedule | 90 | 77 | 0 | 6 | 0 | 7 | 83 of 90 (92%) | 92.8% | 6 | 2m 40s | ✅ Passing (known defects) |
| [#64](https://github.com/jfix1974QA/shopify-automation/actions/runs/51068119396) | 2026-12-22 13:21 UTC | [`1a5fa22`](https://github.com/jfix1974QA/shopify-automation/commit/1a5fa22) | schedule | 90 | 77 | 0 | 6 | 0 | 7 | 83 of 90 (92%) | 92.8% | 6 | 2m 48s | ✅ Passing (known defects) |
| [#63](https://github.com/jfix1974QA/shopify-automation/actions/runs/51037906120) | 2026-12-22 10:47 UTC | [`b01a6d2`](https://github.com/jfix1974QA/shopify-automation/commit/b01a6d2) | push | 90 | 77 | 0 | 6 | 0 | 7 | 83 of 90 (92%) | 92.8% | 6 | 2m 23s | ✅ Passing (known defects) |
| [#61](https://github.com/jfix1974QA/shopify-automation/actions/runs/51035216401) | 2026-12-22 10:33 UTC | [`5c920fd`](https://github.com/jfix1974QA/shopify-automation/commit/5c920fd) | push | 90 | 77 | 0 | 6 | 0 | 7 | 83 of 90 (92%) | 92.8% | 6 | 2m 34s | ✅ Passing (known defects) |
| [#59](https://github.com/jfix1974QA/shopify-automation/actions/runs/51029839635) | 2026-12-22 10:06 UTC | [`98d6f35`](https://github.com/jfix1974QA/shopify-automation/commit/98d6f35) | push | 90 | 72 | 4 | 7 | 0 | 7 | 83 of 90 (92%) | 91.6% | 6 | 3m 54s | ❌ Failing |
| [#58](https://github.com/jfix1974QA/shopify-automation/actions/runs/51028384179) | 2026-12-22 09:59 UTC | [`3fa172e`](https://github.com/jfix1974QA/shopify-automation/commit/3fa172e) | push | 90 | 77 | 1 | 5 | 0 | 7 | 83 of 90 (92%) | 94% | 6 | 2m 50s | ✅ Passing (known defects) |
| [#57](https://github.com/jfix1974QA/shopify-automation/actions/runs/51026427384) | 2026-12-22 09:49 UTC | [`cc9ea59`](https://github.com/jfix1974QA/shopify-automation/commit/cc9ea59) | workflow_dispatch | 90 | 77 | 1 | 5 | 0 | 7 | 83 of 90 (92%) | 94% | 6 | 3m 18s | ✅ Passing (known defects) |
| [#56](https://github.com/jfix1974QA/shopify-automation/actions/runs/50993757048) | 2026-12-22 06:48 UTC | [`2785b09`](https://github.com/jfix1974QA/shopify-automation/commit/2785b09) | push | 90 | 73 | 0 | 3 | 7 | 7 | 76 of 90 (84%) | 96.1% | 6 | 3m 0s | 🚧 No new failures, partly verified |
| [#49](https://github.com/jfix1974QA/shopify-automation/actions/runs/50817138540) | 2026-12-21 14:01 UTC | [`828b4cf`](https://github.com/jfix1974QA/shopify-automation/commit/828b4cf) | schedule | 89 | 53 | 0 | 4 | 25 | 7 | 57 of 89 (64%) | 93% | 5 | 4m 54s | 🚧 No new failures, partly verified |
| [#48](https://github.com/jfix1974QA/shopify-automation/actions/runs/50619366262) | 2026-12-20 11:30 UTC | [`6928a9d`](https://github.com/jfix1974QA/shopify-automation/commit/6928a9d) | schedule | 89 | 50 | 0 | 5 | 27 | 7 | 55 of 89 (62%) | 90.9% | 5 | 4m 24s | 🚧 No new failures, partly verified |
| [#47](https://github.com/jfix1974QA/shopify-automation/actions/runs/50481375885) | 2026-12-19 11:23 UTC | [`809bc30`](https://github.com/jfix1974QA/shopify-automation/commit/809bc30) | schedule | 89 | 51 | 0 | 5 | 26 | 7 | 56 of 89 (63%) | 91.1% | 5 | 4m 34s | 🚧 No new failures, partly verified |
| [#46](https://github.com/jfix1974QA/shopify-automation/actions/runs/50289791947) | 2026-12-18 11:53 UTC | [`e0fa84c`](https://github.com/jfix1974QA/shopify-automation/commit/e0fa84c) | schedule | 89 | 51 | 0 | 5 | 26 | 7 | 56 of 89 (63%) | 91.1% | 5 | 4m 40s | 🚧 No new failures, partly verified |
| [#45](https://github.com/jfix1974QA/shopify-automation/actions/runs/50050433943) | 2026-12-17 12:14 UTC | [`0dc7619`](https://github.com/jfix1974QA/shopify-automation/commit/0dc7619) | schedule | 89 | 50 | 0 | 5 | 27 | 7 | 55 of 89 (62%) | 90.9% | 5 | 5m 11s | 🚧 No new failures, partly verified |
| [#44](https://github.com/jfix1974QA/shopify-automation/actions/runs/49848455995) | 2026-12-16 16:37 UTC | [`f55b1ac`](https://github.com/jfix1974QA/shopify-automation/commit/f55b1ac) | schedule | 89 | 50 | 0 | 5 | 27 | 7 | 55 of 89 (62%) | 90.9% | 5 | 4m 25s | 🚧 No new failures, partly verified |
| [#43](https://github.com/jfix1974QA/shopify-automation/actions/runs/49696157535) | 2026-12-16 01:49 UTC | [`8cec467`](https://github.com/jfix1974QA/shopify-automation/commit/8cec467) | schedule | 89 | 50 | 1 | 4 | 27 | 7 | 55 of 89 (62%) | 92.7% | 5 | 4m 45s | 🚧 No new failures, partly verified |
| [#42](https://github.com/jfix1974QA/shopify-automation/actions/runs/49427417136) | 2026-12-15 00:15 UTC | [`0808627`](https://github.com/jfix1974QA/shopify-automation/commit/0808627) | schedule | 89 | 52 | 0 | 4 | 26 | 7 | 56 of 89 (63%) | 92.9% | 5 | 4m 36s | 🚧 No new failures, partly verified |
| [#41](https://github.com/jfix1974QA/shopify-automation/actions/runs/49161843232) | 2026-12-13 20:47 UTC | [`3543b30`](https://github.com/jfix1974QA/shopify-automation/commit/3543b30) | schedule | 89 | 50 | 0 | 5 | 27 | 7 | 55 of 89 (62%) | 90.9% | 5 | 4m 34s | 🚧 No new failures, partly verified |
| [#40](https://github.com/jfix1974QA/shopify-automation/actions/runs/49028416762) | 2026-12-12 21:27 UTC | [`2978e92`](https://github.com/jfix1974QA/shopify-automation/commit/2978e92) | schedule | 89 | 52 | 0 | 5 | 25 | 7 | 57 of 89 (64%) | 91.2% | 5 | 4m 9s | 🚧 No new failures, partly verified |
| [#39](https://github.com/jfix1974QA/shopify-automation/actions/runs/48891934722) | 2026-12-11 22:45 UTC | [`2752627`](https://github.com/jfix1974QA/shopify-automation/commit/2752627) | schedule | 89 | 50 | 0 | 5 | 27 | 7 | 55 of 89 (62%) | 90.9% | 5 | 4m 42s | 🚧 No new failures, partly verified |
| [#37](https://github.com/jfix1974QA/shopify-automation/actions/runs/48603792076) | 2026-12-10 17:24 UTC | [`4a8d804`](https://github.com/jfix1974QA/shopify-automation/commit/4a8d804) | push | 65 | 33 | 0 | 2 | 26 | 4 | 35 of 65 (54%) | 94.3% | 5 | 5m 54s | 🚧 No new failures, partly verified |
| [#34](https://github.com/jfix1974QA/shopify-automation/actions/runs/48496979647) | 2026-12-10 07:35 UTC | [`4dc9c83`](https://github.com/jfix1974QA/shopify-automation/commit/4dc9c83) | schedule | 89 | 46 | 0 | 9 | 27 | 7 | 55 of 89 (62%) | 83.6% | 6 | 4m 27s | ❌ Failing |
| [#33](https://github.com/jfix1974QA/shopify-automation/actions/runs/48252613924) | 2026-12-09 07:30 UTC | [`898f77e`](https://github.com/jfix1974QA/shopify-automation/commit/898f77e) | schedule | 89 | 46 | 0 | 9 | 27 | 7 | 55 of 89 (62%) | 83.6% | 6 | 4m 27s | ❌ Failing |
| [#32](https://github.com/jfix1974QA/shopify-automation/actions/runs/48006795228) | 2026-12-08 06:59 UTC | [`ad962e4`](https://github.com/jfix1974QA/shopify-automation/commit/ad962e4) | schedule | 89 | 46 | 0 | 9 | 27 | 7 | 55 of 89 (62%) | 83.6% | 6 | 4m 23s | ❌ Failing |
| [#31](https://github.com/jfix1974QA/shopify-automation/actions/runs/47770344924) | 2026-12-07 07:15 UTC | [`91f397b`](https://github.com/jfix1974QA/shopify-automation/commit/91f397b) | schedule | 89 | 47 | 0 | 9 | 26 | 7 | 56 of 89 (63%) | 83.9% | 6 | 4m 42s | ❌ Failing |
| [#30](https://github.com/jfix1974QA/shopify-automation/actions/runs/47620194527) | 2026-12-06 06:54 UTC | [`f0cdf9d`](https://github.com/jfix1974QA/shopify-automation/commit/f0cdf9d) | schedule | 89 | 46 | 0 | 9 | 27 | 7 | 55 of 89 (62%) | 83.6% | 6 | 4m 31s | ❌ Failing |
| [#29](https://github.com/jfix1974QA/shopify-automation/actions/runs/47491347079) | 2026-12-05 06:54 UTC | [`5e109e6`](https://github.com/jfix1974QA/shopify-automation/commit/5e109e6) | schedule | 89 | 46 | 0 | 9 | 27 | 7 | 55 of 89 (62%) | 83.6% | 6 | 4m 33s | ❌ Failing |
| [#28](https://github.com/jfix1974QA/shopify-automation/actions/runs/47285477821) | 2026-12-04 06:58 UTC | [`806edc0`](https://github.com/jfix1974QA/shopify-automation/commit/806edc0) | schedule | 89 | 47 | 0 | 9 | 26 | 7 | 56 of 89 (63%) | 83.9% | 6 | 4m 21s | ❌ Failing |
| [#27](https://github.com/jfix1974QA/shopify-automation/actions/runs/47063808876) | 2026-12-03 08:08 UTC | [`6bca923`](https://github.com/jfix1974QA/shopify-automation/commit/6bca923) | schedule | 89 | 46 | 0 | 9 | 27 | 7 | 55 of 89 (62%) | 83.6% | 6 | 4m 9s | ❌ Failing |
| [#26](https://github.com/jfix1974QA/shopify-automation/actions/runs/46837834902) | 2026-12-02 08:03 UTC | [`e7a766a`](https://github.com/jfix1974QA/shopify-automation/commit/e7a766a) | schedule | 89 | 45 | 0 | 10 | 27 | 7 | 55 of 89 (62%) | 81.8% | 6 | 4m 19s | ❌ Failing |
| [#25](https://github.com/jfix1974QA/shopify-automation/actions/runs/46604242961) | 2026-12-01 08:08 UTC | [`63809a0`](https://github.com/jfix1974QA/shopify-automation/commit/63809a0) | schedule | 89 | 55 | 0 | 11 | 16 | 7 | 66 of 89 (74%) | 83.3% | 6 | 4m 29s | ❌ Failing |
| [#24](https://github.com/jfix1974QA/shopify-automation/actions/runs/46371989006) | 2026-11-30 07:12 UTC | [`99678c3`](https://github.com/jfix1974QA/shopify-automation/commit/99678c3) | schedule | 89 | 55 | 0 | 11 | 16 | 7 | 66 of 89 (74%) | 83.3% | 6 | 4m 23s | ❌ Failing |
| [#23](https://github.com/jfix1974QA/shopify-automation/actions/runs/46235377055) | 2026-11-29 06:51 UTC | [`01218c5`](https://github.com/jfix1974QA/shopify-automation/commit/01218c5) | schedule | 89 | 46 | 0 | 10 | 26 | 7 | 56 of 89 (63%) | 82.1% | 6 | 4m 8s | ❌ Failing |
| [#22](https://github.com/jfix1974QA/shopify-automation/actions/runs/46118763187) | 2026-11-28 06:54 UTC | [`48001f7`](https://github.com/jfix1974QA/shopify-automation/commit/48001f7) | schedule | 89 | 47 | 0 | 10 | 25 | 7 | 57 of 89 (64%) | 82.5% | 6 | 4m 9s | ❌ Failing |
| [#21](https://github.com/jfix1974QA/shopify-automation/actions/runs/45955402383) | 2026-11-27 06:59 UTC | [`f69020e`](https://github.com/jfix1974QA/shopify-automation/commit/f69020e) | schedule | 89 | 48 | 0 | 10 | 24 | 7 | 58 of 89 (65%) | 82.8% | 6 | 4m 28s | ❌ Failing |
| [#20](https://github.com/jfix1974QA/shopify-automation/actions/runs/45771807140) | 2026-11-26 06:57 UTC | [`75eda96`](https://github.com/jfix1974QA/shopify-automation/commit/75eda96) | schedule | 89 | 48 | 0 | 10 | 24 | 7 | 58 of 89 (65%) | 82.8% | 6 | 4m 17s | ❌ Failing |
| [#19](https://github.com/jfix1974QA/shopify-automation/actions/runs/45564586233) | 2026-11-25 06:58 UTC | [`699ec9a`](https://github.com/jfix1974QA/shopify-automation/commit/699ec9a) | schedule | 89 | 46 | 0 | 10 | 26 | 7 | 56 of 89 (63%) | 82.1% | 6 | 4m 28s | ❌ Failing |
| [#18](https://github.com/jfix1974QA/shopify-automation/actions/runs/45344158712) | 2026-11-24 06:56 UTC | [`cce43f1`](https://github.com/jfix1974QA/shopify-automation/commit/cce43f1) | schedule | 89 | 47 | 0 | 10 | 25 | 7 | 57 of 89 (64%) | 82.5% | 6 | 4m 26s | ❌ Failing |
| [#17](https://github.com/jfix1974QA/shopify-automation/actions/runs/45129278455) | 2026-11-23 07:11 UTC | [`ece0341`](https://github.com/jfix1974QA/shopify-automation/commit/ece0341) | schedule | 89 | 46 | 0 | 10 | 26 | 7 | 56 of 89 (63%) | 82.1% | 6 | 3m 59s | ❌ Failing |
| [#16](https://github.com/jfix1974QA/shopify-automation/actions/runs/44995618568) | 2026-11-22 06:51 UTC | [`1b4646e`](https://github.com/jfix1974QA/shopify-automation/commit/1b4646e) | schedule | 89 | 45 | 0 | 10 | 27 | 7 | 55 of 89 (62%) | 81.8% | 6 | 4m 25s | ❌ Failing |
| [#15](https://github.com/jfix1974QA/shopify-automation/actions/runs/44877628461) | 2026-11-21 06:52 UTC | [`b5d8b10`](https://github.com/jfix1974QA/shopify-automation/commit/b5d8b10) | schedule | 89 | 53 | 0 | 5 | 24 | 7 | 58 of 89 (65%) | 91.4% | 6 | 4m 15s | ❌ Failing |
| [#14](https://github.com/jfix1974QA/shopify-automation/actions/runs/44691329679) | 2026-11-20 06:56 UTC | [`3504f8a`](https://github.com/jfix1974QA/shopify-automation/commit/3504f8a) | schedule | 89 | 54 | 1 | 5 | 22 | 7 | 60 of 89 (67%) | 91.7% | 6 | 4m 22s | ❌ Failing |
| [#13](https://github.com/jfix1974QA/shopify-automation/actions/runs/44475880992) | 2026-11-19 06:56 UTC | [`8a8b8ed`](https://github.com/jfix1974QA/shopify-automation/commit/8a8b8ed) | schedule | 89 | 54 | 0 | 6 | 22 | 7 | 60 of 89 (67%) | 90% | 6 | 3m 55s | ❌ Failing |
| [#12](https://github.com/jfix1974QA/shopify-automation/actions/runs/44255062108) | 2026-11-18 06:56 UTC | [`3b1677d`](https://github.com/jfix1974QA/shopify-automation/commit/3b1677d) | schedule | 89 | 51 | 1 | 4 | 26 | 7 | 56 of 89 (63%) | 92.9% | 6 | 8m 31s | ❌ Failing |
| [#11](https://github.com/jfix1974QA/shopify-automation/actions/runs/44035012355) | 2026-11-17 06:57 UTC | [`0480e9f`](https://github.com/jfix1974QA/shopify-automation/commit/0480e9f) | schedule | 89 | 53 | 0 | 6 | 23 | 7 | 59 of 89 (66%) | 89.8% | 6 | 4m 18s | ❌ Failing |
| [#10](https://github.com/jfix1974QA/shopify-automation/actions/runs/43828764051) | 2026-11-16 08:07 UTC | [`97903cf`](https://github.com/jfix1974QA/shopify-automation/commit/97903cf) | schedule | 89 | 50 | 1 | 5 | 26 | 7 | 56 of 89 (63%) | 91.1% | 6 | 4m 7s | ❌ Failing |
| [#9](https://github.com/jfix1974QA/shopify-automation/actions/runs/43687038414) | 2026-11-15 06:47 UTC | [`ef55b1a`](https://github.com/jfix1974QA/shopify-automation/commit/ef55b1a) | schedule | 89 | 54 | 1 | 5 | 22 | 7 | 60 of 89 (67%) | 91.7% | 6 | 4m 22s | ❌ Failing |
| [#8](https://github.com/jfix1974QA/shopify-automation/actions/runs/43567738544) | 2026-11-14 06:43 UTC | [`704fd5c`](https://github.com/jfix1974QA/shopify-automation/commit/704fd5c) | schedule | 89 | 52 | 0 | 6 | 24 | 7 | 58 of 89 (65%) | 89.7% | 6 | 4m 12s | ❌ Failing |
| [#7](https://github.com/jfix1974QA/shopify-automation/actions/runs/43381935024) | 2026-11-13 06:54 UTC | [`82200f0`](https://github.com/jfix1974QA/shopify-automation/commit/82200f0) | schedule | 89 | 50 | 0 | 6 | 26 | 7 | 56 of 89 (63%) | 89.3% | 6 | 4m 20s | ❌ Failing |
| [#6](https://github.com/jfix1974QA/shopify-automation/actions/runs/43171562542) | 2026-11-12 06:55 UTC | [`78d2e56`](https://github.com/jfix1974QA/shopify-automation/commit/78d2e56) | schedule | 89 | 52 | 1 | 5 | 24 | 7 | 58 of 89 (65%) | 91.4% | 6 | 4m 9s | ❌ Failing |
| [#5](https://github.com/jfix1974QA/shopify-automation/actions/runs/42975692104) | 2026-11-11 06:54 UTC | [`f2e9fbd`](https://github.com/jfix1974QA/shopify-automation/commit/f2e9fbd) | schedule | 89 | 49 | 2 | 4 | 27 | 7 | 55 of 89 (62%) | 92.7% | 6 | 4m 14s | ❌ Failing |
| [#4](https://github.com/jfix1974QA/shopify-automation/actions/runs/42882386969) | 2026-11-10 19:09 UTC | [`e6a951e`](https://github.com/jfix1974QA/shopify-automation/commit/e6a951e) | push | 89 | 50 | 0 | 5 | 27 | 7 | 55 of 89 (62%) | 90.9% | 6 | 4m 23s | ❌ Failing |
| [#3](https://github.com/jfix1974QA/shopify-automation/actions/runs/42829629022) | 2026-11-10 13:59 UTC | [`3a17b31`](https://github.com/jfix1974QA/shopify-automation/commit/3a17b31) | push | 89 | 49 | 0 | 6 | 27 | 7 | 55 of 89 (62%) | 89.1% | 6 | 6m 15s | ❌ Failing |
| [#2](https://github.com/jfix1974QA/shopify-automation/actions/runs/42827257169) | 2026-11-10 13:44 UTC | [`6b424bc`](https://github.com/jfix1974QA/shopify-automation/commit/6b424bc) | workflow_dispatch | 89 | 51 | 2 | 5 | 24 | 7 | 58 of 89 (65%) | 91.4% | 6 | 12m 48s | ❌ Failing |
| [#1](https://github.com/jfix1974QA/shopify-automation/actions/runs/42822779517) | 2026-11-10 13:14 UTC | [`2eaea0b`](https://github.com/jfix1974QA/shopify-automation/commit/2eaea0b) | push | 89 | 52 | 0 | 7 | 23 | 7 | 59 of 89 (66%) | 88.1% | 6 | 21m 25s | ❌ Failing |

## Latest build by pack ([#66](https://github.com/jfix1974QA/shopify-automation/actions/runs/51591207392))

| Pack | Passed | Flaky | Failed | Blocked | Skipped |
|---|---:|---:|---:|---:|---:|
| ui | 7 | 0 | 0 | 4 | 1 |
| ui-mobile | 7 | 0 | 0 | 3 | 2 |
| functional | 24 | 0 | 1 | 0 | 4 |
| non-functional | 13 | 0 | 2 | 0 | 0 |
| api | 17 | 0 | 0 | 0 | 0 |
| regression | 5 | 0 | 0 | 0 | 0 |

---
[Index](README.md)
