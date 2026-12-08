import { Input } from "~/components/ui/input";
import { Search, X } from "lucide-react";
import { type HTMLAttributes } from "react";
import { cn } from "~/lib/utils";

interface SearchBarProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
  onInputChange: (value: string) => void;
}

const SearchBar = ({ value, onInputChange, className }: SearchBarProps) => {
  return (
    <div className={cn(className, "relative")}>
      <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        className="pr-9 pl-9 font-mono"
        type="text"
        aria-label="Search covers"
        placeholder="Search covers"
        value={value}
        onChange={(e) => onInputChange(e.target.value)}
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          className="absolute inset-y-0 right-0 flex items-center pr-3 text-muted-foreground hover:text-foreground"
          onClick={() => onInputChange("")}
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
