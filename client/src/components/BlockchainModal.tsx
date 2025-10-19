import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Copy, ExternalLink, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface BlockchainModalProps {
  open: boolean;
  onClose: () => void;
  documentName: string;
  transactionHash: string;
  blockNumber: string;
  timestamp: Date;
  walletAddress: string;
  signatureHash: string;
}

export function BlockchainModal({
  open,
  onClose,
  documentName,
  transactionHash,
  blockNumber,
  timestamp,
  walletAddress,
  signatureHash,
}: BlockchainModalProps) {
  const { toast } = useToast();

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: `${label} copied to clipboard`,
    });
  };

  const InfoRow = ({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) => (
    <div className="space-y-1">
      <p className="text-sm text-muted-foreground">{label}</p>
      <div className="flex items-center gap-2">
        <p className={`text-sm font-medium ${mono ? "font-mono" : ""} break-all`}>
          {value}
        </p>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 shrink-0"
          onClick={() => copyToClipboard(value, label)}
          data-testid={`button-copy-${label.toLowerCase().replace(/\s+/g, '-')}`}
        >
          <Copy className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-6 w-6 text-chart-2" />
            <DialogTitle>Blockchain Verification</DialogTitle>
          </div>
          <DialogDescription>
            Document signature verified on blockchain
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <Card>
            <CardContent className="pt-6 space-y-4">
              <InfoRow label="Document Name" value={documentName} />
              <InfoRow label="Transaction Hash" value={transactionHash} mono />
              <InfoRow label="Block Number" value={blockNumber} />
              <InfoRow label="Signature Hash" value={signatureHash} mono />
              <InfoRow label="Wallet Address" value={walletAddress} mono />
              <InfoRow
                label="Timestamp"
                value={timestamp.toLocaleString()}
              />
            </CardContent>
          </Card>

          <Button
            variant="outline"
            className="w-full"
            onClick={() => window.open(`https://sepolia.etherscan.io/tx/${transactionHash}`, "_blank")}
            data-testid="button-view-explorer"
          >
            <ExternalLink className="h-4 w-4 mr-2" />
            View on Block Explorer
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
