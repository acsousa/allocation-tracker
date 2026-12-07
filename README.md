# Quartermaster

### Direct crypto versus crypto ETFs

Entering BTC, ETH, or XRP prompts for ETF or directly held cryptocurrency.
ETFs retain the exchange ticker. Direct holdings use distinct local labels
(`BTC-DIRECT`, `ETH-DIRECT`, `XRP-DIRECT`) and names such as “Bitcoin (held directly)”.
These local labels are not exchange tickers. CSV imports require the same choice
per ambiguous row before matching holdings; both investments can coexist in one
account. Existing saved holdings are not automatically renamed or reinterpreted.
Unconfirmed legacy crypto symbols are left untouched during import rather than
overwritten with an ETF's balance. Expense-ratio research remains separate from
the app until its coverage and verification requirements pass.

**Your real allocation, across all your accounts.** Quartermaster is a local-file
portfolio tracker at [realallocation.com](https://realallocation.com).
It combines allocation charts, quarterly reviews, tax estimates, and retirement
and 529 simulations. It does not connect to your bank or execute trades.

See [product context](docs/product-context.md) for the durable product purpose,
privacy commitments, planning direction, and desktop/mobile requirement.

## Separate public site and local app

The [standalone retirement prototype](docs/retirement-prototype.md) is available
at `/retirement-calculator.html`, linked from the public landing page. Its build
shares the application's projection engine without loading the fund catalog.

- **`index.html` is the public landing page.** It stays lightweight and links to
  the dedicated app at `/app/`.
- **`app.html` is the application source.** Its JavaScript, styles, and charts
  are inline; its instrument-catalog marker is filled at build time. No framework
  or runtime dependencies are needed. The build emits
  it at `dist/app/index.html` and as the self-contained offline download.
- **`data/instruments.json` is the editable offline instrument catalog.** The
  build validates and embeds it; neither app fetches it at runtime. Rebuild after
  edits and preview `dist`, rather than opening the source `app.html` directly.
- **`scripts/marketing-shell.js`, `assets/marketing.css`, and
  `assets/marketing.js` are the shared public
  shell.** The build uses them to keep the landing, pricing, and privacy headers,
  footers, width, navigation, and interaction patterns synchronized.
- **Your portfolio `.json` file is your data.** Open it locally at the beginning
  of a session and save it when you finish. Your holdings and balances are never
  uploaded by this release. Keep a backup somewhere you trust.

The hosted website uses Google Analytics (GA4, `G-MM26T8RTHV`) for usage
measurement and Cloudflare Web Analytics for visits and performance. The Google
tag is immediately after `<head>` on the main, pricing, and privacy pages; the
build removes it from the standalone download. Hosted app views and selected workflow events are configured in `site-analytics.js`;
only the production HTTPS domains send these events. See
[analytics setup](docs/launch-analytics.md#google-analytics-4) for reporting configuration.
Portfolio contents are not sent to analytics. The standalone download has no
analytics. Future cloud saving would be optional and would require choosing to
upload data.

## Getting started

1. Choose **Start here**, then **Build my portfolio**.
2. Follow **Accounts → Goals → Holdings**. Start with one account, choose an
   example or custom allocation target (or decide later), and enter holdings.
   Reset to default clears the setup target; the review band remains ±5 points.
3. Choose **Finish setup · view dashboard** to record your first check-in in the
   current session. This does **not** write a file to disk.
4. Explore your allocation, then choose **Save file** before leaving. An amber
   **⚠ Save needed** button means there is unsaved work.
5. Next time, choose **Open an existing portfolio file** in the landing guide and
   select your JSON file. The app opens it directly without a second picker. This
   reads the file locally; it is not an upload.

Finish an in-progress check-in with **Record check-in** before saving the file.
Chrome/Edge can support saving back to a selected file; browsers without that
capability download a new copy. Keep the latest copy and check where it was saved.
There is no automatic portfolio backup or server recovery.

## Maintaining instrument data

Edit `data/instruments.json` for ticker classifications, illustrative tax
assumptions, the US total-market split, and wash-sale review groups. User-defined
classifications take priority. Catalog corrections do not rewrite saved holdings,
custom compositions, historical balances, or user overrides.

Some known mixed-exposure funds require a manual classification instead of an
incorrect single-class guess. After adding a holding, click its ticker and expand Fund allocation details to
enter a percentage split. CSV imports place unresolved tickers in Other and tell
the user to review their classifications.

Run `npm run check` after edits. It validates the catalog and tests both hosted
and standalone builds. The development address remains
**http://127.0.0.1:8747/** (`npm run dev`).

See [the instrument audit](docs/instrument-data-audit.md) and
`data/instrument-audit.json` for the source checks, conservative fund universe,
limitations, and the strict **greater than 90%** coverage requirement for each new
fund field. Sourced fund names are available for 2,074 of 2,104 audit records
(98.6%); validated expense observations cover 1,995 (94.8%). Historical returns
and automatic allocation splits remain disabled pending independent checks. Run `npm run audit:funds`
for the current counts and missing symbols. Existing tax profiles are modeling estimates, not a
current fund-data feed.

**Explore the demo** opens a read-only sample portfolio. Navigation and temporary
simulation adjustments are available; account, holding, target, and check-in
edits and portfolio-file saving are blocked. Choose **Start your portfolio** to
enter setup with empty data. Printed demo reports are labeled as sample data.

## Navigation

- **Dashboard:** your current allocation, target comparison, drift, and account
  drill-down. This is the app's landing view after opening a portfolio or setup.
- **Check-in:** enter balances for a dated snapshot, starting from prior values.
- **Review:** compare the latest two check-ins by account. Changes include market
  moves and cash flows, so they are **balance changes, not investment returns**.
  The review tabs are Since last check-in, Allocation, Holdings, Cost, History, and Goals.
- **Plan:** explore proposed changes based on your inputs and record decisions.
- **Report:** a responsive review workspace with four summary cards, nested
  allocations, changes, committed moves, and complete fund-cost/tax tables.
  Retirement and college projections sit inside their respective account sections.
  Print / Save PDF (or Cmd/Ctrl+P) runs configured simulations before printing;
  their latest-check-in basis is labeled separately from the report snapshot.
  The PDF uses US Letter portrait, 0.55-inch margins and major-section page breaks.
  Print at 100% with backgrounds on and browser headers/footers off. Column headings
  repeat on continuation pages; the largest-three screen toggle never removes PDF
  rows. The demo fits seven pages; larger portfolios can require more.
  Report styles and licensed fonts are embedded for both hosted and offline use.
- **Outlook:** retirement and college simulations with adjustable assumptions.
- **Settings:** accounts, children, tax profile, retirement inputs, and file tools.

The mobile **Navigate** menu selects the main view. **Help** explains the app and
local-file model. The logo returns to the public landing page.

### Retirement planning ages

In **Settings → Retirement**, **Plan through age** defaults to 95 and can be
edited up to 110. It controls the full simulation horizon, confidence, additional
savings estimate, charts, and report. It must extend at least one year beyond
both your current age and retirement age. Older files receive the default; the
app extends it when necessary to keep the horizon in the future.

**Survivor age (first death)** is separate: when a spouse is entered, it changes
taxes and income from that age in modeled retirement years. The model uses
single tax rates, the larger active Social Security benefit, and each pension's
survivor percentage. This is a simplified annual transition; death-year filing
rules and detailed survivor-benefit eligibility are not modeled. Both ages use
the primary user's age timeline, including when planning for a younger spouse.

**Annual spending target** is after-tax spending every retirement year in
today's dollars. Actual portfolio withdrawals vary with taxes, Social Security,
pensions, and required distributions. **Additional Savings Gap** estimates extra
annual taxable-account savings before retirement using up to 2,500 repeatable
simulation paths; it is an illustrative estimate, not a savings instruction.

## Cloudflare Workers deployment

The main deployed page is the lightweight **`index.html`** landing page; the app
is emitted at **`/app/`**. Do not upload individual files: pricing, privacy,
shared assets, the app, and compatibility URLs must be deployed together.

### Git-connected Worker

| Setting | Value |
| --- | --- |
| Git repository | `acsousa/allocation-tracker` |
| Root directory | `/` |
| Build command | `node scripts/build-site.js` |
| Deploy command | `npx wrangler deploy --assets ./dist` |
| Version command | `npx wrangler versions upload --assets ./dist` |
| Production branch | `main` |

Workers Builds runs the build command first, then Wrangler uploads only the
generated `dist` assets. The checked-in `wrangler.jsonc` identifies the existing
Worker and gives both production and preview commands the same asset and routing
configuration. Use a feature branch for preview deployments before merging;
production deploys from `main`.

This setup uses Cloudflare's free static-asset hosting and GitHub Actions' free
allowance for public repositories; it does not require a database, server-side
function, paid API, or paid market-data feed. Wrangler is pinned in
`package-lock.json` so Cloudflare and local builds use the same deploy tooling.

In Cloudflare, enable **SSL/TLS → Edge Certificates → Always Use HTTPS**. The
site also sends an HSTS header after a browser reaches HTTPS, but the dashboard
toggle is what redirects an initial plain-HTTP request. Keep automatic analytics
enabled and exclude `/downloads/*` so the standalone file remains tracker-free.

In GitHub, protect `main` and require the **Verify static site / verify** status
check before merge. Keep the existing feature-branch → pull request → squash
merge workflow; Cloudflare should deploy production only from `main`.

### Manual / Direct Upload

Run:

```bash
node scripts/build-site.js
```

Upload the **contents of `dist/`** as one deployment. Its root should contain:

```text
dist/
  index.html                   # lightweight public landing at /
  app/index.html               # portfolio application at /app/
  allocation-tracker.html      # compatibility redirect for old bookmarks
  pricing.html
  privacy.html
  assets/marketing.css         # shared public-page layout and interactions
  favicon.svg                 # browser tab icon
  404.html                     # visible error page, with a home link
  _headers
  downloads/quartermaster.html # standalone offline copy
```

Keep Cloudflare's existing automatic analytics injection enabled; the default
build does not add a duplicate beacon. Exclude `/downloads/*` from injection.
See [analytics configuration](docs/launch-analytics.md) for manual/disabled modes.

Cloudflare Workers static assets may normalize `/index.html` to `/` and
`/pricing.html` to `/pricing`. The links and fragment routes support the default
`auto-trailing-slash` behavior. See
[Cloudflare's HTML handling documentation](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/).

### Blank-page fix and deployment checks

During the September 2026 investigation, production `/` served the app, while
`/allocation-tracker.html` returned **HTTP 404 with an empty body**. Pricing and
logo links still pointed to that missing URL. The in-page Open the app button
worked in the browser test; the missing destination was the reproduced failure.

The public Start Here guide sends a chosen action to `/app/`; a bare hosted
`/app/` visit returns to that guide. The standalone download opens the same
guide in place. The repository's small
`allocation-tracker.html` compatibility page redirects there while preserving
query parameters and app anchors.

After deploying, verify:

- `/` displays the landing page, and **Start here** opens the guide without leaving it.
- **Build my portfolio** enters `/app/#setup` directly; demo links enter their requested app view.
- `/pricing` → **Start here** opens the same guide.
- Pricing's section links land on the intended main-page sections.
- `/allocation-tracker.html` still opens the app.
- An unknown URL shows the custom 404 page instead of a blank response.
- Demo navigation works and portfolio edits are blocked.

If an old page remains after deployment, check for custom Cloudflare cache rules
and purge stale cached HTML. Do not use aggressive caching for these HTML pages.

## Local development and verification

```bash
# Build and serve the exact deployment output on the fixed development port.
npm run dev
# Open http://127.0.0.1:8747/

# Exact regression and build check used by GitHub Actions.
npm ci
npm run check
```

The canonical development address is **http://127.0.0.1:8747/** (app: `/app/`).
Always use port **8747** for this project. Reuse an existing Quartermaster server
on that port; if another process owns it, report the conflict rather than switching
ports. `npm run dev` fails if the port is occupied and never selects a different one.
Rebuild after edits to refresh the served deployment files.

For direct source development, serve the repository root instead of `dist`, using
the same host and port after stopping the deployment preview.
Rebuild after source edits before testing `dist`. Never use a real portfolio file
for testing; use the demo or a throwaway copy.

### Where to edit copy

- `index.html`: public landing content.
- `app.html`: starter dialog (`dialogHTML`, `onboard` case), setup
  (`renderSetup`), and application text.
- `pricing.html`: introductory offer and planned paid capabilities.
- `privacy.html`: privacy disclosures.
- `scripts/marketing-shell.js`: shared public navigation and footer markup.
- `assets/marketing.css`: shared public layout, width, and interaction styles.
- `assets/marketing.js`: landing-page Start Here dialog behavior.

`dist/` is generated and ignored by Git. Use the built output when reviewing
public-page chrome because the shared shell is applied at build time.

## v14: Costs and holding editor

Branch: `codex/drag-analyzer-holding-editor`. Preview at **http://127.0.0.1:8747/app/**.

- Review → **Cost** opens the Drag analyzer. Fund expenses and current
  distribution-tax estimates are separate; scope includes all accounts and 529s.
- Click a blue underlined holding in Check-in, Holdings, or the analyzer to edit.
  The compact editor exposes original position inputs, expense ratio, yield, and
  the long-term holding checkbox. Fee/yield changes apply across all accounts;
  Reset restores the bundled value. Unknown holding periods stay unknown unless edited.
- `data/fund-fees.json` supplies one offline expense ratio for **1,995/2,104 funds
  (94.82%)**. Net total is preferred, followed by issuer total or gross without a
  known waiver. Basis and sources remain in the dataset; no extra form fields.
  See `data/fund-fees-audit.md` for source samples and excluded records.
- Unknown or expired fees are excluded, never zero. Cards show annual costs,
  weighted ratio and assessed-asset coverage; all fee/tax table columns sort.
  Coverage includes unresolved investments, excludes confirmed direct holdings,
  and shows covered instrument counts alongside the dollar-weighted percentage.
  It never rounds incomplete coverage up to 100%.
- The overview shows total annual costs as dollars | return impact, with Fund
  and Tax links inside their cards. Helpers sit within each detailed section.
  Demo funds use the same bundled fees as real portfolios. Dialogs lock background
  scrolling and restore the previous page position on close.
- Recorded check-ins are read-only. Start/resume a check-in to change identity,
  account, value, basis, classification, allocation split, or holding-period status.
  Record on an unused date. Reopening an editor preserves staged edits; discarding
  the check-in discards its position and assumption edits.
- When a position changes, historical identity is preserved separately. Historical
  fee/tax estimates explicitly use current assumptions, not reconstructed past fees.
- Yield/tax assumptions affect current tax analysis and related planning estimates.
  Fees are not deducted from balances, gains, or retirement/college simulation
  returns. Those simulations retain their existing asset-class assumptions.
- Portfolio format **v8** preserves overrides and historical identities. Existing
  files migrate on open. Use a separate copy when testing: v13 of the app cannot
  open files saved in this newer format.

The editor model, UI, and CSS live in `assets/holding-editor-model.js`,
`assets/holding-editor-ui.js`, and `assets/holding-editor.css`. The build embeds
these into both app versions; no extra runtime requests are required.
`npm run check` includes dedicated editor, expense, history, and file-validation
regressions in `test/holding-editor.test.js`.

## Roadmap and limitations

Queued for a future release (not implemented):

- **In-app 529 planner parity:** bring the standalone college calculator improvements
  from [PR #14](https://github.com/acsousa/allocation-tracker/pull/14) into the
  application’s multi-child 529 planner. Include published-cost presets with source
  attribution, compact 2/4/6-year coverage choices, editable contributions targeting
  85% funding confidence, monthly/yearly entry with equivalent amounts, working
  cost-basis conversion, investment-mix refresh, compact settings and result cards,
  round chart-axis labels, and a cumulative-contributions line ending at the final
  deposit. Reuse shared calculations and preserve existing saved plans, per-child
  inputs, historical check-ins, and shared settings. Keep annual deposit timing
  explicit and avoid silently changing existing assumptions. This is a follow-up
  task; PR #14 does not implement these controls in the application.

- **Fund data:** expand validated bundled expense data and refine the prototype
  editor based on usability feedback.
- **Expense ratios:** reconcile the remaining excluded records and maintain
  issuer data freshness. Review simulation treatment separately to avoid
  subtracting fees twice from returns.
- **Tax characterization:** broaden independently audited issuer tax-year data
  before replacing modeling defaults. Expense-ratio observations do not provide
  qualified-dividend shares, distribution yields, or state exemptions.



Optional cloud saving, review reminders, and ongoing downloadable reports are
**coming soon**. Reports are free during the introductory release; there is no
checkout or download quota yet.

A future release may add an automatic, device-local browser recovery copy to
reduce accidental loss between file saves. It should show separate timestamps
for the browser recovery copy and the user-owned portfolio file, offer recovery
rather than silently replacing a file, and provide a way to clear local recovery
data. Browser recovery is not a backup and does not replace the portable file as
the durable source of truth.

Tax figures use simplified rules and entered assumptions; simulations illustrate
possible outcomes, not forecasts or guarantees. This is a personal tracking and
education tool, not investment, tax, or legal advice.

See the [review summary](docs/review-summary.md),
[financial review](docs/financial-review.md), [UX review](docs/ux-review.md), and
[architecture roadmap](docs/architecture-review.md). Older review documents refer
to the app's former source filename, `allocation-tracker.html`.

### X link preview checks

Run `npm run check:social` to check the public page and image with a Twitterbot
user agent. The build includes explicit crawler rules and an image-content
version in the preview URL. Deploy the full `dist` directory before testing X;
localhost changes cannot affect X previews.

On October 5, the live homepage and 1200×630 PNG both returned HTTP 200, and
the homepage contained the expected large-image X card metadata. That does not
prove X's own crawler can reach the site or that its cached card is current.
If a new post still lacks a card, inspect Cloudflare Security Events for X's
actual request before changing a firewall rule; do not disable bot protection
globally. A profile website field is not a post preview. No X post was submitted
as part of this check.


### Vanguard / Fidelity directory expansion (2026-10-07)

The offline catalog covers every public ticker found in the collected U.S.
Vanguard investor/workplace and Fidelity retail, advisor, money-market and ETF
lists: **418 Vanguard** and **1,350 Fidelity** entries. Share classes remain
separate. Non-ticker employer trusts and non-U.S. products are excluded. This is
completeness against these named directories, not a guarantee that every legacy
or newly launched product appears in them.

See [the coverage and sample audit](data/issuer-directory-audit.md). Directory
facts are in `data/research/issuer-directory-expansion.json`; no portfolio data
is involved. New mixed/global/sector funds with uncertain allocations require
review rather than receiving an invented split. Existing classifications and
modeled tax assumptions remain unchanged. Advisor sales loads and account fees
are not included in expense ratios.

Collection/import workflow (research only; never run by a browser):

1. Download the public URLs recorded in the snapshot's `sources` array, preserving
   their listed filenames. Verify current responses, dates and expected counts.
2. Run `python3 scripts/collect-issuer-directories.py <download-folder> YYYY-MM-DD`.
3. Run `python3 scripts/verify-issuer-directory-gaps.py` for exact-CUSIP fee gaps.
4. Independently sample issuer product pages and review any temporary fee waivers.
   Update `issuer-directory-waivers.json` only with confirmed terms.
5. Run `node scripts/import-issuer-directories.js`, update the normalization review
   date in `scripts/fund-fees.js`, then run `node scripts/fund-fees.js` and
   `npm run audit:funds`. Review exclusions and maintain >90% usable fee coverage.
6. Refresh expected counts and audit notes, then run `npm run check`.

The build embeds the audited catalog and fees; this expansion adds no runtime
requests or live market-data dependency.

## College cost assumptions

College planning keeps four main inputs and defaults to the annual cost today. A
small Cost today / At enrollment toggle converts the same estimate and shows the
equivalent amount underneath. The estimate year is stored automatically. For example,
$58,600 in 2024 and its equivalent projected amount in 2042 produce the same bills
when the annual cost-growth assumption is identical. The default college-cost
increase is **4% per year**, including general inflation, based on the historical
tuition CAGR reported by [Education Data Initiative](https://educationdata.org/average-cost-of-college)
(September 2026). Applying tuition growth to total attendance cost is an editable
planning simplification, not a prediction.

The engine grows each nominal bill from the estimate year, including increases
during college, then converts it once to real dollars using general inflation.
The cost-year anchor is saved in schema 9. Older files retain their original
constant-real-cost behavior and display a review notice until the user edits
the cost or cost-growth assumption. Existing portfolio files are never edited automatically.

College results default to future dollars, separately from the retirement display.
The display toggle does not change inputs or funding confidence. The report lists
nominal bills by calendar year and explicitly labels its real-dollar chart.
Contributions may stay fixed, grow with general inflation, or grow at a custom
rate, and may optionally continue during college. Deposits occur at future year-end
before that year's bill; no extra deposit is assumed at the current starting point.

One College settings section (collapsed at the bottom, after all children) contains
shared cost growth, its source, and contribution assumptions. Annual contribution
increases default to None, meaning fixed nominal deposits. Changing a shared
setting applies it to every child; previously saved cost rates remain until a
shared rate is explicitly chosen. The yearly bill table is inside How to read this plan.
Historical 529 points use each check-in's recorded holding/account mapping,
including subsequently archived holdings. Missing child records are not plotted
as zero. Teal history is separate from the simulated range: future-dollar display
preserves recorded amounts, while today's-dollar display adjusts past purchasing
power with general inflation. Tooltip values always identify the recorded amount.

## Standalone college calculator

`/college-calculator.html` is a shareable one-child 529 savings simulator, linked
from the public landing page and navigation. It shares the app's college engine,
dated cost schedule, asset assumptions and age-based glide paths through the build;
it does not load the instrument catalog. Contributions default to a fixed annual
amount, with 4% college-cost growth and 2.5% general inflation, both editable.

Simulations run in a local worker. Financial inputs are not stored automatically
or sent through analytics; only allowlisted usage event names are tracked.
The copy-link button shares the calculator URL without inputs. Portfolio setup
starts a fresh portfolio; it does not invent accounts from the aggregate savings.
The dedicated 1200×630 PNG and Open Graph/X metadata are emitted by the build.
The public URL becomes shareable after deployment, not merely after creating a PR.
