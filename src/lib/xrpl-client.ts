import { Client, Wallet, xrpToDrops, dropsToXrp } from "xrpl";

export const XRPL_WS = "wss://s.altnet.rippletest.net:51233";

let clientInstance: Client | null = null;

export async function getClient(): Promise<Client> {
  if (clientInstance && clientInstance.isConnected()) {
    return clientInstance;
  }
  clientInstance = new Client(XRPL_WS);
  await clientInstance.connect();
  return clientInstance;
}

export async function disconnectClient() {
  if (clientInstance?.isConnected()) {
    await clientInstance.disconnect();
  }
  clientInstance = null;
}

export async function generateFundedWallet(): Promise<{ wallet: Wallet; balance: string }> {
  const client = await getClient();
  const wallet = Wallet.generate();
  
  try {
    const fundResult = await client.fundWallet(wallet, { amount: "1000" });
    return {
      wallet: fundResult.wallet,
      balance: fundResult.balance,
    };
  } catch (e) {
    return { wallet, balance: "0" };
  }
}

export async function getAccountInfo(address: string) {
  const client = await getClient();
  try {
    const info = await client.request({
      command: "account_info",
      account: address,
      ledger_index: "validated",
    });
    return info.result.account_data;
  } catch {
    return null;
  }
}

export async function getLedgerIndex(): Promise<number> {
  const client = await getClient();
  const ledger = await client.request({ command: "ledger", ledger_index: "validated" });
  return ledger.result.ledger_index;
}

export { Wallet, xrpToDrops, dropsToXrp, Client };
