import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatXRP(drops: string | number, decimals = 6): string {
  const n = typeof drops === "string" ? parseFloat(drops) : drops;
  return (n / 1_000_000).toFixed(decimals);
}

export function xrpToDrops(xrp: number): string {
  return Math.floor(xrp * 1_000_000).toString();
}

export function shortAddress(addr: string, chars = 6): string {
  if (!addr || addr.length < 12) return addr;
  return `${addr.slice(0, chars)}…${addr.slice(-4)}`;
}

export function explorerTx(hash: string) {
  return `https://testnet.xrpl.org/transactions/${hash}`;
}

export function explorerAccount(addr: string) {
  return `https://testnet.xrpl.org/accounts/${addr}`;
}
