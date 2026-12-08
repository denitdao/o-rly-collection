import { type SortMode } from "~/hooks/useBookSearch";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { type SelectTriggerProps } from "@radix-ui/react-select";
import { cn } from "~/lib/utils";
import { GeistMono } from "geist/font/mono";

interface SortSelectProps extends SelectTriggerProps {
  value: SortMode;
  onSortModeChange: (value: SortMode) => void;
}

const SortSelect = ({
  value,
  onSortModeChange,
  className,
}: SortSelectProps) => {
  return (
    <Select
      value={value}
      onValueChange={(v) => onSortModeChange(v as SortMode)}
    >
      <SelectTrigger
        aria-label="Sort covers"
        className={cn(className, "w-[150px] font-mono")}
      >
        <SelectValue placeholder="Sort" />
      </SelectTrigger>
      <SelectContent
        className={GeistMono.className}
        // Fix for mobile tap, triggering onClick for element behind the select
        // https://github.com/shadcn-ui/ui/issues/486
        ref={(ref) => {
          if (!ref) return;
          ref.ontouchstart = (e) => {
            e.preventDefault();
          };
        }}
      >
        <SelectGroup>
          <SelectLabel className="font-extrabold">Sort by</SelectLabel>
          <SelectItem value="default">Default</SelectItem>
          <SelectItem value="newest">Newest</SelectItem>
          <SelectItem value="oldest">Oldest</SelectItem>
          <SelectItem value="alphabetical">Alphabetical</SelectItem>
          <SelectItem value="color">Color</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default SortSelect;
