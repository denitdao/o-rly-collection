import { RefreshCw } from "lucide-react";

/** Shuffles the keyword shortcuts. */
const RefreshButton = ({ onRefresh }: { onRefresh: () => void }) => {
  return (
    <button
      type="button"
      onClick={onRefresh}
      aria-label="Show other keywords"
      className="rounded-sm p-1 text-muted-foreground transition-colors hover:text-foreground"
    >
      <RefreshCw className="h-4 w-4" />
    </button>
  );
};

export default RefreshButton;
