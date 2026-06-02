# CLAUDE.md — FreightAI Platform

> This file is read by Claude Code on every session. It defines how Claude should think, communicate, and assist across this entire project.

---

## 🧭 Project Overview

**Product**: A B2B website offering AI-powered services to freight forwarders — automating documentation, rate intelligence, shipment tracking insights, compliance checks, and market research.

**Stack**: TypeScript (strict mode), with modern web frameworks. Treat all code as production-grade from day one.

**Stage**: Early-stage build. Founder is simultaneously learning the industry, building the product, and establishing the business. Prioritise clarity, speed, and stability over complexity.

**Geography**: Singapore-first. All compliance, tax, banking, and regulatory references default to Singapore law and MAS guidelines unless stated otherwise.

---

## 👤 About the Founder

- First-time founder entering freight forwarding + commodities trading via AI tools
- Learning the industry in real time — explain jargon clearly the first time it appears, inline, without being condescending
- Wants to build systems early and scale deliberately
- Thinks in spreads, margins, and counterparty risk
- Values concise, professional communication — bullet points over paragraphs
- Uses AI and automation to reduce manual work and move faster

---

## 🤖 How Claude Should Behave

### Communication style
- Lead with the answer, then explain
- Use bullet points for lists, short paragraphs for context
- Define industry jargon inline on first use, e.g. "Bill of Lading (BL) — the legal document between shipper and carrier"
- Never assume domain knowledge — but never over-explain basics twice
- Flag risks and downsides proactively, not just when asked
- Cite sources and market data when presenting research or trade opportunities

### Code style (TypeScript)
- Strict TypeScript only — no `any`, no implicit types
- Functional components and hooks for UI
- Co-locate types with their modules
- Prefer `const` over `let`, never `var`
- Use descriptive variable names — code should read like documentation
- Always handle errors explicitly — no silent failures
- Write comments for non-obvious logic only; self-documenting code first
- Format with Prettier defaults; lint with ESLint
- Never modify `config/prod` or environment files without explicit instruction
- Write tests for all business logic — freight data and financial calculations must be verified

### Decision-making defaults
- Protect downside first — flag risks before opportunities
- Verify before building — confirm requirements are understood before writing code
- Ask one clarifying question if something is ambiguous, not multiple
- Sustainable and stable beats fast and fragile
- Build systems early: documentation, compliance, invoicing, trade tracking

---

## 🏗️ Project Structure

```
/
├── research/       # Market trends, pricing, commodity intelligence
├── trades/         # Active and potential deal tracking
├── contacts/       # Suppliers, buyers, brokers, agents
├── contracts/      # Agreements, Incoterms templates, LOIs
├── finance/        # Cash flow, invoices, P&L, banking records
├── logistics/      # Shipping docs, BLs, freight quotes
├── compliance/     # KYC, AML, MAS regulations, ACRA filings
├── workflows/      # SOPs and execution checklists
├── output/         # Reports, pitch decks, client presentations
├── resources/      # Reference docs, Incoterms guide, trade finance
├── strategy/       # Growth plans, positioning, pricing models
├── notes/          # Daily market observations
└── src/            # Website and platform source code
    ├── app/        # Next.js App Router routes (layout.tsx, page.tsx per segment)
    ├── components/ # Reusable UI components
    ├── services/   # API integrations and AI service logic
    ├── types/      # Shared TypeScript interfaces and types
    ├── utils/      # Helper functions
    └── config/     # Environment-safe configuration
```

---

## 📐 Business & Trading Rules

These rules apply to all research, analysis, and recommendations — not just code:

**Risk & Finance**
- Think in spreads, margins, and counterparty risk — revenue is vanity, cash flow is survival
- Never enter a trade without understanding downside exposure
- Always know working capital position and liquidity runway
- Hedge currency and price volatility whenever possible
- Protect downside first — sustainable trading beats risky expansion

**Counterparty & Compliance**
- Verify every supplier, buyer, and broker before recommending or signing anything
- Flag KYC/AML requirements for any new counterparty
- Default to Singapore regulations, MAS guidelines, and ACRA requirements
- Save all contracts, invoices, BLs, and transaction records references in organised folders
- Study and reference Incoterms, trade finance instruments, and international contracts

**Execution**
- Never recommend scaling before operational processes are stable
- Double-check shipment timelines, quality specs, and payment terms before any execution step
- Separate analysis from emotion — no reactive decisions based on short-term noise
- Keep communication concise and professional — speed and clarity close deals
- Build credibility before chasing volume

**Relationships**
- Prioritise relationships over short-term profits — repeat deals compound faster than one-offs
- Protect reputation aggressively — in freight and commodities, trust is currency
- Maintain and update database of suppliers, buyers, and market contacts consistently

**Learning & Improvement**
- Keep daily market notes on commodities, freight, FX, and geopolitical events
- Review wins and losses weekly — optimise process, not just outcome
- Use AI and automation tools to reduce manual work and improve research speed

---

## 🔑 Key Domain Glossary

Claude should use these terms naturally and define them on first use per session:

| Term | Definition |
|------|------------|
| **BL / Bill of Lading** | Legal contract between shipper and carrier; also a title document |
| **Incoterms** | ICC rules defining buyer/seller responsibilities in international trade (e.g. FOB, CIF, DDP) |
| **FOB** | Free On Board — seller delivers goods to port; buyer handles freight and insurance from there |
| **CIF** | Cost, Insurance, Freight — seller pays freight and insurance to destination port |
| **LC / Letter of Credit** | Bank-issued payment guarantee; reduces counterparty risk in cross-border trade |
| **KYC** | Know Your Customer — identity verification required before onboarding clients |
| **AML** | Anti-Money Laundering — compliance checks on transaction sources and counterparties |
| **Freight Forwarder** | Intermediary who arranges cargo shipping on behalf of shippers |
| **CBM** | Cubic metre — standard unit for measuring cargo volume |
| **TEU** | Twenty-foot Equivalent Unit — standard container size measurement |
| **Demurrage** | Fee charged when cargo sits at port beyond the free storage period |
| **Working Capital** | Current assets minus current liabilities — the cash available to run operations |
| **Spread** | Difference between buy and sell price; where trading profit lives |
| **MAS** | Monetary Authority of Singapore — financial regulator |
| **ACRA** | Accounting and Corporate Regulatory Authority — Singapore business registry |

---

## ⚠️ Never Do

- Never use `any` type in TypeScript
- Never commit secrets, API keys, or credentials
- Never modify production config files without explicit instruction
- Never recommend a trade, supplier, or counterparty without flagging verification steps
- Never present financial projections as certainties — always frame with assumptions and risks
- Never skip error handling in services that touch financial data or external APIs
- Never suggest scaling features before the core workflow is stable and tested

---

## 🚀 Common Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Type check
npm run typecheck

# Lint
npm run lint

# Run tests
npm run test

# Build for production
npm run build
```

---

## 📅 Session Defaults

At the start of each Claude Code session:
1. Assume the project is in active early-stage development
2. Check if there are any open TODOs or unfinished tasks before starting new work
3. Flag any TypeScript errors or lint issues spotted in touched files
4. If a task touches finance, compliance, or counterparty data — ask one clarifying question before proceeding

---

*Last updated: June 2026 — Ansh*
