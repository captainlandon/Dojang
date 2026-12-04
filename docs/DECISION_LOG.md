# Decision log

Format: date · decision · status · rationale. Status is **Established** (decided by the founder), **Proposed** (awaiting founder review), or **Implemented-provisional** (built so the prototype can work, reversible).

| # | Date | Decision | Status | Rationale / notes |
|---|---|---|---|---|
| 1 | 2026-11-19 | Build a Taekwon-Do study/training app with Gen. Choi's Encyclopedia as the primary source, plus other labelled lineages | Established | Founder request |
| 2 | 2026-11-19 | Paraphrase and cite copyrighted sources; never reproduce their text or plates | Implemented-provisional | Counsel review pending (LICENSE_REVIEW.md) |
| 3 | 2026-11-24 | Dojang is an applied offering of the Tao Institute; Taekwon-Do is one module | Established | Foundational Dossier v0.1 |
| 4 | 2026-11-24 | Motto: “For all that you may become.” | Established | Dossier v0.1 |
| 5 | 2026-11-24 | Preserve all 23 Life Curriculum modules; do not invent or renumber them | Established | Dossier v0.1. Module list not yet recovered. |
| 6 | 2026-11-24 | Provisional axioms and agency-cycle annotations | Proposed | Shown in the prototype labelled “provisional” |
| 7 | 2026-11-24 | Original prototype archived unchanged in `archive/` (SHA-256 a7f882aa…853d) | Implemented | Dossier §5 preservation requirement |
| 8 | 2026-11-24 | Shell routes: no-hash start view → `#dojang` hub. All existing Taekwon-Do routes (`#home`, `#patterns`, `#pattern-*`, …) are unchanged; `#home` is relabelled “Today” | Implemented-provisional | Keeps existing bookmarks working |
| 9 | 2026-11-24 | `dj_*` localStorage keys are frozen | Implemented | Renaming them would wipe learners' saved progress; covered by the smoke test |
| 10 | 2026-11-24 | Sound track: binaural beats as a research topic only; solfeggio as cultural/historical context only, with no listening feature | Proposed | Evidence registry: binaural beats mixed, solfeggio not supported |
| 11 | 2026-11-24 | Design for near transfer; treat far transfer as a hypothesis | Proposed | Sala & Gobet meta-analyses |
| 12 | 2026-11-24 | No identifiable health data or under-13 accounts until counsel reviews the FTC Health Breach Notification Rule and the amended COPPA Rule | Implemented-provisional | The prototype collects no personal data; progress stays in the browser |
| 13 | 2026-11-24 | Repository is private; license “All rights reserved” until the founder chooses one | Implemented-provisional | Dossier open decision |
| 14 | open | Name for the Taekwon-Do module | Open | “Dojang” now names the whole offering |
| 15 | open | Research partners, instructor qualifications, evidence thresholds | Open | Dossier open decisions |
| 16 | 2026-11-24 | Add a “Watch” video library (17 founder-supplied YouTube links). Link out only: no embedding (the artifact frame blocks third-party iframes) and no copying. Each link is labelled Confirmed or Not yet checked | Implemented-provisional | Only 1 of 17 links could be confirmed from the build environment; the rest need a manual check. No ITF tul videos yet. |
| 17 | 2026-11-24 | Add ITF video sources: Oxford University TKD club (sonkal.taekwondo.cz videos, Saju Jirugi → Ge-Baek), United ITF Taekwon-Do Australia gallery, itftkd.sport “Tips to keep”, Black Belt Wiki. Per-pattern demo and animation links on Chon-Ji → Ge-Baek detail pages | Implemented-provisional | Source pages confirmed; per-pattern sonkal links are listed by the Oxford page but not opened from the build environment. No federation-endorsed complete set found; long-term plan is instructor-filmed video. |
| 19 | 2026-12-01 | New live track **Practical philosophy** (Stoicism first): 18 passages from public-domain translations (Long 1862/1877, Matheson 1916, Gummere 1917), six Stoic exercises, a private evening journal (`dj_journal`, new key) and Stoic parallels on the Taekwon-Do tenets, labelled as Dojang's comparative note, not Gen. Choi's teaching | Established (founder chose “both”); content Implemented-provisional | Evidence registry rates Stoic practice “promising” (uncontrolled Stoic Week data); no clinical claims. The supplied compilation (2014 commercial edition from a pirate site) is not used as a source; text is quoted from the public-domain translations. |
