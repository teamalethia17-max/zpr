# StreamPay XRPL

**Institutional-grade programmable payroll & milestone escrow on the XRP Ledger.**

Dark, minimal fintech UI inspired by Linear / Stripe / Ramp. Real XRPL Testnet transactions (EscrowCreate, EscrowFinish, Payment) executed server-side so the demo works without browser wallet extensions.

## Features

- **Employer Treasury** — KPI dashboard, milestone escrow creation with crypto-conditions, programmable split rules (Contractor / Tax Vault / Platform Fee)
- **Contractor Portal** — live streaming payroll counter, cash-out, milestone claim with EscrowFinish
- **Live XRPL Feed** — every transaction logged with explorer links
- **Testnet Faucet** — one-click funding of demo wallets

## Stack

- Next.js 15 (App Router) + TypeScript + Tailwind CSS + Framer Motion
- `xrpl` (xrpl.js) → XRPL Testnet `wss://s.altnet.rippletest.net:51233`
- `five-bells-condition` for PREIMAGE-SHA-256 escrow conditions

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

1. Click **Fund Testnet Vault** (hits the official Testnet faucet).
2. Create a Milestone Escrow → real `EscrowCreate` lands on Testnet.
3. Switch to Contractor Portal → **Simulate Milestone Approval** → `EscrowFinish`.
4. Adjust split sliders and **Simulate Webhook Trigger** → three Payment txs.
5. Watch the streaming counter and **Cash Out Now**.

All private seeds stay on the server. Wallets are generated once per process and reused.

## API Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/api/xrpl/status` | GET | Connection + wallet balances + ledger index |
| `/api/xrpl/fund` | POST | Fund employer (or other) via Testnet faucet |
| `/api/xrpl/escrow-create` | POST | EscrowCreate with crypto-condition |
| `/api/xrpl/escrow-finish` | POST | EscrowFinish with fulfillment |
| `/api/xrpl/split` | POST | Three parallel Payments according to % rules |
| `/api/xrpl/payment` | POST | Single Payment (stream cash-out) |

## License

MIT
