import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

/** Top bar shared by every page: wordmark home link and the generator link. */
const OrlyHeader = () => {
  return (
    <header className="sticky top-0 z-30 border-b bg-background">
      <div className="mx-auto flex h-14 max-w-(--breakpoint-2xl) items-center justify-between px-4">
        <Link href="/" className="text-lg font-extrabold tracking-tight">
          O RLY<span className="align-super text-xs text-sky-400">?</span>
          <span className="ml-2 font-mono text-sm font-normal text-muted-foreground">
            covers
          </span>
        </Link>
        <Link
          href="https://make.orlybooks.com/"
          className="flex items-center gap-1 font-mono text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          Make your cover
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </header>
  );
};

export default OrlyHeader;
