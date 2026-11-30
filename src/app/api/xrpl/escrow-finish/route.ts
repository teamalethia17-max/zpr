import { NextResponse } from "next/server";
import { getClient } from "@/lib/xrpl-client";
import { getOrCreateWallet } from "@/lib/demo-wallets";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { owner, sequence, fulfillment, condition } = body;

    if (!owner || sequence === undefined || !fulfillment) {
      return NextResponse.json(
        { success: false, error: "Missing owner, sequence or fulfillment" },
        { status: 400 }
      );
    }

    const client = await getClient();
    const finisher = getOrCreateWallet("employer");

    const finishTx: any = {
      TransactionType: "EscrowFinish",
      Account: finisher.classicAddress,
      Owner: owner,
      OfferSequence: Number(sequence),
      Condition: condition,
      Fulfillment: fulfillment,
    };

    const prepared = await client.autofill(finishTx);
    const signed = finisher.sign(prepared);
    const result = await client.submitAndWait(signed.tx_blob);

    const meta = result.result.meta as any;
    if (meta?.TransactionResult !== "tesSUCCESS") {
      throw new Error(`EscrowFinish failed: ${meta?.TransactionResult}`);
    }

    return NextResponse.json({
      success: true,
      txHash: result.result.hash,
      explorer: `https://testnet.xrpl.org/transactions/${result.result.hash}`,
      message: "Escrow finished successfully — funds released to contractor",
    });
  } catch (error: any) {
    console.error("EscrowFinish error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to finish escrow" },
      { status: 500 }
    );
  }
}
