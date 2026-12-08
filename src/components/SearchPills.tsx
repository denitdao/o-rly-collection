import { cn } from "~/lib/utils";
import { type BookColor } from "~/server/storage/books";

export type PillData = {
  keyword: string;
  colors: BookColor[];
};

interface SearchPillsProps {
  activeKeyword: string;
  pillDataArray: PillData[];
  onKeywordClick: (keyword: string) => void;
}

// Full class names so Tailwind picks them up.
const DOT_COLORS: Record<BookColor, string> = {
  gray: "bg-gray-400",
  red: "bg-red-500",
  orange: "bg-orange-500",
  yellow: "bg-yellow-400",
  lime: "bg-lime-500",
  green: "bg-green-500",
  teal: "bg-teal-500",
  cyan: "bg-cyan-500",
  sky: "bg-sky-500",
  blue: "bg-blue-500",
  indigo: "bg-indigo-500",
  violet: "bg-violet-500",
  fuchsia: "bg-fuchsia-500",
  pink: "bg-pink-500",
};

/** Keyword shortcuts. Dots show the most common cover colors for each keyword. */
const SearchPills = ({
  activeKeyword,
  pillDataArray,
  onKeywordClick,
}: SearchPillsProps) => {
  const active = activeKeyword.trim().toLowerCase();

  return (
    <>
      {pillDataArray.map((pillData) => (
        <button
          key={pillData.keyword}
          type="button"
          onClick={() => onKeywordClick(pillData.keyword)}
          className={cn(
            "flex items-center gap-1.5 rounded-sm py-1 font-mono text-sm transition-colors hover:text-foreground",
            pillData.keyword === active
              ? "text-foreground underline decoration-sky-400 decoration-2 underline-offset-4"
              : "text-muted-foreground",
          )}
        >
          <span className="flex -space-x-0.5">
            {pillData.colors.map((color) => (
              <span
                key={color}
                className={cn(
                  "h-2 w-2 rounded-full ring-1 ring-background",
                  DOT_COLORS[color],
                )}
              />
            ))}
          </span>
          {pillData.keyword}
        </button>
      ))}
    </>
  );
};

export default SearchPills;
