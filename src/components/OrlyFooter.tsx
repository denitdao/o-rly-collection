import Link from "next/link";

// Read once per module load instead of on every render.
const CURRENT_YEAR = new Date().getFullYear();

const linkClass = "transition-colors hover:text-foreground";

const OrlyFooter = () => {
  return (
    <footer className="mt-auto border-t">
      <div className="mx-auto flex max-w-(--breakpoint-2xl) flex-col gap-3 px-4 py-6 font-mono text-xs text-muted-foreground">
        <p className="max-w-3xl leading-relaxed">
          Not affiliated with O&apos;Reilly Media, Inc. These covers are
          parodies made for fun and do not aim to discredit O&apos;Reilly Media.
          Images come from free online sources and are not owned by this site.
        </p>
        <p className="flex flex-wrap gap-x-4 gap-y-1">
          <Link href="/about" className={linkClass}>
            About
          </Link>
          <Link href="/privacy" className={linkClass}>
            Privacy
          </Link>
          <Link
            href="https://github.com/denitdao/o-rly-collection"
            className={linkClass}
          >
            GitHub
          </Link>
          <Link href="/metrics" className={linkClass}>
            Site metrics
          </Link>
          <span>
            © {CURRENT_YEAR}{" "}
            <Link href="https://x.com/DChurchyn" className={linkClass}>
              DenITDao
            </Link>
          </span>
        </p>
      </div>
    </footer>
  );
};

export default OrlyFooter;
