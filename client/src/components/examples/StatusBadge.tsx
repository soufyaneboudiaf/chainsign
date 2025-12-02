import { StatusBadge } from "../StatusBadge";

export default function StatusBadgeExample() {
  return (
    <div className="p-4 space-y-4">
      <StatusBadge status="unsigned" />
      <StatusBadge status="signed" />
      <StatusBadge status="blockchain" />
    </div>
  );
}
