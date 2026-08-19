# Contributing

Issues and pull requests are welcome. This is a small project, so the bar is
simple: keep each change focused on one thing, and say why in the description.

## Getting set up

```sh
npm install
npm run dev
```

You need a usage export CSV to see anything. Export one from the Anthropic
Console, or hand write a small CSV with the columns listed in the README.

## Before opening a pull request

- Run `npm run lint` and `npm run build`.
- The dashboard must stay entirely client side. It parses a file containing
  billing data, so no change may send that data over the network, write it to
  storage, or persist it beyond the tab. This is the one rule that is not
  negotiable.
- Do not commit a real usage export, even a small one. It contains API key
  identifiers and spend.

Please open an issue first for anything that changes behaviour or widens scope,
so the approach can be agreed before you spend time on it. Issues labelled
`good first issue` are self contained and a good place to start.
