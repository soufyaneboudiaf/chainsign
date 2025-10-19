import { createHash, randomBytes } from "crypto";

// Blockchain simulation for storing signature hashes
export function generateSignatureHash(signatureData: string): string {
  return createHash("sha256").update(signatureData).digest("hex");
}

export function simulateBlockchainTransaction(signatureHash: string): {
  transactionHash: string;
  blockNumber: string;
} {
  // Simulate blockchain transaction
  const transactionHash = "0x" + createHash("sha256")
    .update(signatureHash + Date.now() + randomBytes(16).toString("hex"))
    .digest("hex");
  
  // Simulate block number (random between 10000000 and 99999999)
  const blockNumber = String(Math.floor(Math.random() * 89999999) + 10000000);

  return {
    transactionHash,
    blockNumber,
  };
}

export async function storeOnBlockchain(signatureHash: string): Promise<{
  transactionHash: string;
  blockNumber: string;
}> {
  // Simulate blockchain delay
  await new Promise((resolve) => setTimeout(resolve, 1000));
  
  return simulateBlockchainTransaction(signatureHash);
}
