import { Badge } from "@/components/ui/badge";
import { FileText, CheckCircle2, Loader2 } from "lucide-react";

type Status = "unsigned" | "signed" | "blockchain";

interface StatusBadgeProps {
  status: Status;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = {
    unsigned: {
      label: "Unsigned",
      icon: FileText,
      className: "bg-muted text-muted-foreground",
    },
    signed: {
      label: "Signed",
      icon: CheckCircle2,
      className: "bg-chart-3/10 text-chart-3",
    },
    blockchain: {
      label: "On Blockchain",
      icon: CheckCircle2,
      className: "bg-chart-2/10 text-chart-2",
    },
  };

  const { label, icon: Icon, className } = config[status];

  return (
    <Badge className={className} data-testid={`badge-status-${status}`}>
      <Icon className="h-3 w-3 mr-1" />
      {label}
    </Badge>
  );
}
