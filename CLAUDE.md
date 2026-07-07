# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

This is **not a software codebase**. It is a research/document project on Singapore's
Central Provident Fund (中央公积金, CPF). There is no build, lint, test, or run step.
Work here is reading source material and authoring/editing Chinese-language educational
documents. The audience is Chinese new immigrants to Singapore and financial-advisory
practitioners.

## Repository contents

- `新加坡CPF公积金制度调研报告.md` — the primary deliverable: a structured research
  report (12 chapters) covering CPF's design, history, account structure, contribution &
  allocation rules (incl. new-PR graduated rates), the five official pillars (retirement,
  healthcare, housing, growing savings, providing for loved ones), and two 专章: 第十章
  「从五险一金到 CPF——制度对照与落地实务」(incl. 拿 PR 自动生效清单 10.4、35 岁拿 PR
  情景案例 10.5) and 第十一章 CPF treatment after renouncing PR/citizenship. 第十二章 is
  a speaker-outline summary.
- `演示稿大纲-公民PR版.md` — 28-page HTML-deck outline derived from the report, scoped to
  a Singapore Citizen (SC) + PR general-audience talk (not PR-only). **Must be kept in
  sync with both the report and `ppt-soft-editorial/`**: any substantive report change
  (figures, new schemes, structure) requires checking whether the outline needs the same
  update, and any outline change (page merges/splits, reordering, wording) must be mirrored
  in the HTML deck — page numbers, `data-page`/hash anchors, and any in-deck cross-page
  references (「见第 N 页」) drift out of sync easily when pages are merged or reordered.
  附二 in this file is the HTML design brief (page-footer badge convention, semantic color
  mapping, engineering requirements).
- `CPF演讲稿-公民PR版.md` — speech script paired with the outline above.
- `ppt-soft-editorial/` — the current HTML deck (`index.html`, self-contained, Soft
  Editorial visual system: Cormorant Garamond + LXGW WenKai TC/Noto Serif SC, warm-cream
  palette) plus a matching PDF export. Five-color semantic mapping is fixed deck-wide and
  must not be repurposed per-chart: OA=lemon, SA/RA=sage, MA=blush, 公民限定/⚠警示=pink,
  非 CPF 外部计划（MOM/HDB/MOH/IRAS）=lilac; everything else (retirement tiers, plan names,
  insurance products) uses neutral cards. Page-footer badges show the verification date
  「2026.7.2 审核」, not per-page effective dates — precise effective dates live only on the
  cover angle-note and the closing 数据口径 page. Earlier deck builds (`ppt/`, `ppt-warm/`,
  `ppt-citizen/`, `ppt-local/`, `ppt-transit/`) and the general-audience outline/script were
  removed 2026-07-03 as superseded; `ppt-soft-editorial/` is the sole maintained deck.
- `social-card-cpf-schemes/` — Xiaohongshu social-card assets (own render pipeline,
  `node_modules`/`render.mjs`). Independent deliverable, not a deck version; may lag the report.
- `CPFcontributionratesfrom1Jan2026.pdf`, `CPFAllocationRatesfromJanuary2026.pdf` —
  official CPF Board source PDFs, **effective 1 Jan 2026**. The contribution PDF's
  Tables 2–5 are the authoritative source for **SPR 1st/2nd-year graduated rates (G/G, F/G)**.
- `jan2027cpfcontributionrates.pdf`, `jan2027cpfallocationrates.pdf` —
  official CPF Board source PDFs, **effective 1 Jan 2027**.

The report's data is keyed to the **1 Jan 2026** rates; retirement/re-employment ages
(64/69) are keyed to **MOM, effective 1 Jul 2026**; last full verification 2026-07-02.
The 2027 PDFs are forward-looking source material; do not silently mix 2026 and 2027
figures — state the effective date for any rate cited.

## Authoring conventions (follow these when editing the report)

- **Language**: Simplified Chinese body text. On first appearance of any CPF scheme or
  account, give the official Singapore Chinese name + English (e.g. 特别账户 SA,
  保健储蓄 MediSave). Do not substitute mainland-China equivalents. If the official SG
  Chinese name cannot be verified (e.g. SRS — MOF/IRAS pages are English-only), use the
  English name alone rather than an unverified translation.
- **Non-CPF schemes** mentioned for context (EHG/PHG — HDB; MediFund — MOH; SRS — MOF/IRAS;
  retirement/re-employment ages — MOM) must be explicitly marked 非 CPF 计划 / 体系之外.
- **Data provenance**: every figure must trace to CPF Board or the relevant SG official
  source (MOM, MOH, IRAS, MOF, ask.gov.sg). The report header and the grouped-by-chapter
  「数据来源」section at the end record the口径 (effective date + verification date).
  When you change a number, update both.
- **Diagrams**: the report uses Mermaid (`timeline`, `flowchart`, etc.) embedded in
  fenced code blocks. Keep diagrams in sync with the prose tables.
- **Structure**: chapters 一–四 are foundational mechanics; 五–九 follow CPF's five
  official pillars (退休·医疗·住房·增值·家人保障); 十–十一 are 专章 for new immigrants;
  十二 is a speaker-outline summary.
- **Worked examples** (e.g. 10.5 案例) must list all frozen assumptions, use 2026-口径
  parameters, and end with a non-prediction/non-guarantee disclaimer.

## Data-accuracy discipline (important)

CPF parameters change by policy and have hard effective dates. Before stating or editing
any rate, ceiling, age threshold, or scheme rule:

1. Verify against the official source (the PDFs here, cpf.gov.sg, or the relevant
   ministry), not memory.
2. State the effective date (most figures here are「2026 年 1 月 1 日生效」).
3. Note recent policy shifts the report already tracks — e.g. SA closure at age 55 from
   Jan 2025, platform-worker contributions from 2025, post-2024-04-01 rules for leaving SG,
   retirement age 63→64 and re-employment 68→69 from 1 Jul 2026 (target 65/70 by 2030),
   CareShield premiums payable to 67 **or 10 years, whichever later** (matters for
   mid-career new PRs).

Treat any figure not confirmed against a current official source as unverifiable and flag
it rather than guessing.

## Source-access tips (learned from verification runs)

- `cpf.gov.sg/service/article/...` pages are JS-rendered and often CAPTCHA-blocked for
  WebFetch/Jina. Workarounds: the quarterly interest-rate **news releases** (render fine
  via Jina and contain the peg formulas), WebSearch snippets, or the repo PDFs.
- `hdb.gov.sg` returns 403 to scrapers — use CPF Board's educational articles about HDB
  grants, or WebSearch snippets, as accessible equivalents.
- `ask.gov.sg` (MOH FAQ), `careshieldlife.gov.sg`, `mom.gov.sg`, `iras.gov.sg`, and
  `mof.gov.sg` fetch cleanly via Jina (`r.jina.ai/<url>`).
