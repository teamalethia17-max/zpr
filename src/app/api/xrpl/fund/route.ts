import { NextResponse } from "next/server";
import { getClient } from "@/lib/xrpl-client";
import { getOrCreateWallet } from "@/lib/demo-wallets";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const role = (body.role as string) || "employer";

    const client = await getClient();
    const wallet = getOrCreateWallet(role as any);

    const result = await client.fundWallet(wallet, { amount: "1000" });

    return NextResponse.json({
      success: true,
      address: result.wallet.classicAddress,
      balance: result.balance,
      message: `Funded ${role} wallet with 1000 XRP from Testnet faucet`,
    });
  } catch (error: any) {
    console.error("Fund error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Faucet request failed. Try again in a few seconds.",
      },
      { status: 500 }
    );
  }
}
