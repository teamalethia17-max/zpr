import { NextResponse } from "next/server";
import { getClient, xrpToDrops } from "@/lib/xrpl-client";
import { getOrCreateWallet } from "@/lib/demo-wallets";
// @ts-ignore
import * as cc from "five-bells-condition";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      amountXRP = 10,
      milestoneTitle = "Milestone",
      unlockCondition = "Manual approval",
      destination,
    } = body;

    const client = await getClient();
    const employer = getOrCreateWallet("employer");
    const contractor = getOrCreateWallet("contractor");
    const dest = destination || contractor.classicAddress;

    const preimage = Buffer.from(
      `streampay-${milestoneTitle}-${Date.now()}-${Math.random().toString(36).slice(2)}`
    );
    const fulfillment = new cc.PreimageSha256();
    fulfillment.setPreimage(preimage);
    const condition = fulfillment.getConditionBinary().toString("hex").toUpperCase();
    const fulfillmentHex = fulfillment.serializeBinary().toString("hex").toUpperCase();

    const now = Math.floor(Date.now() / 1000);
    const cancelAfter = now + 24 * 60 * 60;

    const escrowTx: any = {
      TransactionType: "EscrowCreate",
      Account: employer.classicAddress,
      Destination: dest,
      Amount: xrpToDrops(amountXRP),
      Condition: condition,
      CancelAfter: cancelAfter,
    };

    const prepared = await client.autofill(escrowTx);
    const signed = employer.sign(prepared);
    const result = await client.submitAndWait(signed.tx_blob);

    if (result.result.meta && typeof result.result.meta === "object" && "TransactionResult" in result.result.meta) {
      const meta = result.result.meta as any;
      if (meta.TransactionResult !== "tesSUCCESS") {
        throw new Error(`EscrowCreate failed: ${meta.TransactionResult}`);
      }
    }

    const sequence = prepared.Sequence;

    return NextResponse.json({
      success: true,
      txHash: result.result.hash,
      sequence,
      condition,
      fulfillment: fulfillmentHex,
      amountXRP,
      destination: dest,
      milestoneTitle,
      unlockCondition,
      explorer: `https://testnet.xrpl.org/transactions/${result.result.hash}`,
    });
  } catch (error: any) {
    console.error("EscrowCreate error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create escrow" },
      { status: 500 }
    );
  }
}
