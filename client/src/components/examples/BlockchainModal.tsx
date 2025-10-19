import { useState } from "react";
import { BlockchainModal } from "../BlockchainModal";
import { Button } from "@/components/ui/button";

export default function BlockchainModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>Open Blockchain Modal</Button>
      <BlockchainModal
        open={open}
        onClose={() => setOpen(false)}
        documentName="Contract Agreement.pdf"
        transactionHash="0x7f9fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91385"
        blockNumber="12345678"
        timestamp={new Date()}
        walletAddress="0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb"
        signatureHash="0x9f3b98ec8a44d4af3614d1c2eb7b11a91385c5c067e67681b2b6813fec231e2a"
      />
    </div>
  );
}
