# claude cost dashboard

Drop in an Anthropic Console usage export and get a readable picture of who on
your team is spending what on Claude Code, broken down by person, model, day, and
token type.

The export itself is a wide CSV with one row per model, per day, per token type.
It answers no question on its own. This turns it into four views.

Everything happens in your browser. The file is never uploaded anywhere.

## Why

An organisation wide Claude Code bill tells you the total and nothing else. The
useful questions are per person: who is driving spend, which model, and how much
of it is cache reads that cost a tenth of the price. Those are all derivable from
the export, which is why this is a static page rather than a service.

## Usage

```sh
npm install
npm run dev
```

Then export usage from the Anthropic Console and drop the CSV onto the page.

## The four views

- **Overview** — total spend for the period, split into Claude Code and workspace
  usage, with daily spend and a per model breakdown.
- **Users** — every person ranked by spend.
- **User detail** — one person's daily spend, models, and token mix.
- **Tokens** — token counts and cost by type, so cache reads, cache writes, input,
  and output can be compared directly.

## What the CSV needs

Columns used from the export: `usage_date_utc`, `model`, `workspace`, `api_key`,
`usage_type`, `context_window`, `token_type`, `cost_usd`, `list_price_usd`,
`cost_type`, `inference_geo`, `speed`.

People are identified from the API key name. A key named
`claude_code_key_jane.doe_a1b2` becomes "Jane Doe". Any key that does not match
that shape is shown under its own name instead, so nothing is dropped, it is just
less readable. If your team names keys differently, `extractUser` in
`src/utils.ts` is the one place to change.

Token counts are not in the export. They are derived by dividing cost by the
published price per million tokens for that model and token type, using the table
in `src/pricing.ts`. Cost figures come straight from the export. If a model
or token type has no rate, the dashboard lists the affected models and keeps
their costs. Token estimates and efficiency rankings use only users whose
token charges all have rates. Run `node --test tests/pricing.test.mjs` with
Node 24 to check the calculations with synthetic data.

## Privacy

A usage export contains API key identifiers and spend. This app parses it with
PapaParse in the browser and holds the result in memory. There is no backend, no
telemetry, no storage, and no network request with your data in it. Closing the
tab discards everything.

Please keep it that way if you contribute. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Stack

React 19, TypeScript, Vite, Zustand for state, PapaParse for CSV, React Router.
No UI framework.

## Licence

MIT. See [LICENSE](LICENSE).
