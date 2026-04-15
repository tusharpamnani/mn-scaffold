# mn-scaffold

> Scaffold Midnight blockchain projects from a curated template registry, interactively, in seconds.

[![Follow](https://img.shields.io/github/followers/tusharpamnani?label=Follow&style=social)](https://github.com/tusharpamnani)
[![GitHub stars](https://img.shields.io/github/stars/tusharpamnani/mn-scaffold?style=social)](https://github.com/tusharpamnani/mn-scaffold)

## Usage

```bash
npx mn-scaffold
```

### Direct Installs

Skip interactive selection by providing a template ID and (optionally) a project name:

```bash
# Provide only template (will prompt for name)
npx mn-scaffold --template <id>

# Fully automated: template + project name
npx mn-scaffold --template <id> [project-name]
```

The CLI walks you through three simple steps:

1. **Category**: pick a domain (Basics, DeFi, ZK & Privacy, etc.)
2. **Template**: choose from available templates with descriptions
3. **Project name**: defaults to the template slug

Your project is scaffolded locally and ready to build.

## Templates

Templates are fetched live from the [Midnight Club](https://midnight-club-zeta.vercel.app/) registry. Current offerings:

### Basics
- Hello World
- Counter
- Calculator

### State & Storage
- Todo
- Bulletin Board

### Governance & Finance
- Escrow
- Voting
- Quadratic Voting

### DeFi Primitives
- Token Transfers
- Bonding Curve

### ZK & Privacy
- ZK Allowlist
- Battleship

All templates are Compact smart contracts targeting the Midnight testnet.

## How it works

Templates live in [`tusharpamnani/midnight-programs-list`](https://github.com/tusharpamnani/midnight-programs-list) as subdirectories in a monorepo. The CLI fetches metadata from `templates.json` hosted on Midnight Club, then uses `degit` to scaffold only the chosen subdirectory, no full repo clone, no extra history.

## Contributing a template

1. Add your template as a subdirectory in `midnight-programs-list` following the existing structure.
2. Add an entry to `templates.json` in the Midnight Club repo:
```json
{
  "id": "your-template-id",
  "title": "Your Template",
  "description": "One sentence describing what it demonstrates.",
  "category": "ZK & Privacy",
  "repo": "tusharpamnani/midnight-programs-list",
  "subdir": "compact-your-template",
  "branch": "main",
  "link": "https://github.com/tusharpamnani/midnight-programs-list/tree/main/compact-your-template"
}
```

3. Open a PR, once merged, the template is live in the CLI immediately.

## Built with

- [`prompts`](https://github.com/terkelg/prompts) — interactive CLI prompts
- [`degit`](https://github.com/Rich-Harris/degit) — fast template scaffolding
- [`kleur`](https://github.com/lukeed/kleur) — terminal colors

## License

MIT © [Tushar Pamnani](https://github.com/tusharpamnani)