import { Wallet } from "xrpl";

// In-memory store for demo session wallets (server-side only)
// On first fund request we generate and fund real Testnet wallets.

interface DemoState {
  employer?: { seed: string; address: string };
  contractor?: { seed: string; address: string };
  taxVault?: { seed: string; address: string };
  platform?: { seed: string; address: string };
}

const globalForDemo = globalThis as unknown as { __streampayDemo?: DemoState };

export function getDemoState(): DemoState {
  if (!globalForDemo.__streampayDemo) {
    globalForDemo.__streampayDemo = {};
  }
  return globalForDemo.__streampayDemo;
}

export function getOrCreateWallet(role: keyof DemoState): Wallet {
  const state = getDemoState();
  if (state[role]) {
    return Wallet.fromSeed(state[role]!.seed);
  }
  const wallet = Wallet.generate();
  state[role] = { seed: wallet.seed!, address: wallet.classicAddress };
  return wallet;
}

export function setWallet(role: keyof DemoState, seed: string, address: string) {
  const state = getDemoState();
  state[role] = { seed, address };
}

export function getAddress(role: keyof DemoState): string | null {
  const state = getDemoState();
  return state[role]?.address ?? null;
}
