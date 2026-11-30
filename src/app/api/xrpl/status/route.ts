import { NextResponse } from "next/server";
import { getClient, getLedgerIndex, getAccountInfo } from "@/lib/xrpl-client";
import { getAddress, getOrCreateWallet } from "@/lib/demo-wallets";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const client = await getClient();
    const ledgerIndex = await getLedgerIndex();
    
    const employer = getOrCreateWallet("employer");
    const contractor = getOrCreateWallet("contractor");
    const taxVault = getOrCreateWallet("taxVault");
    const platform = getOrCreateWallet("platform");

    const employerInfo = await getAccountInfo(employer.classicAddress);
    const contractorInfo = await getAccountInfo(contractor.classicAddress);

    return NextResponse.json({
      connected: client.isConnected(),
      ledgerIndex,
      network: "XRPL Testnet",
      wallets: {
        employer: {
          address: employer.classicAddress,
          balance: employerInfo ? Number(employerInfo.Balance) / 1_000_000 : 0,
        },
        contractor: {
          address: contractor.classicAddress,
          balance: contractorInfo ? Number(contractorInfo.Balance) / 1_000_000 : 0,
        },
        taxVault: { address: taxVault.classicAddress },
        platform: { address: platform.classicAddress },
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to connect to XRPL Testnet", connected: false },
      { status: 500 }
    );
  }
}
