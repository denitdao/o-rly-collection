import Link from "next/link";

// Read once per module load instead of on every render.
const CURRENT_YEAR = new Date().getFullYear();

const OrlyFooter = () => {
  return (
    <footer className="mt-auto bg-white px-4 py-8">
      <div className="mx-auto max-w-(--breakpoint-2xl) text-center">
        <div
          className="flex rounded-lg bg-blue-50 p-4 text-left text-sm text-blue-800"
          role="alert"
        >
          <svg
            className="mt-[2px] mr-3 inline h-4 w-4 shrink-0"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
          </svg>
          <div>
            <span className="font-bold">LEGAL NOTICE:</span>
            <ul className="mt-1.5 ml-2 list-inside list-disc">
              <li>
                This website is not affiliated with O&apos;Reilly Media, Inc.
              </li>
              <li>
                The covers shown here are intended for amusement and do not aim
                to discredit O&apos;Reilly Media in any way.
              </li>
              <li>
                All images are sourced from free online distribution and are not
                under the ownership of the website owner.
              </li>
            </ul>
          </div>
        </div>
        <p className="mx-auto mt-8 font-mono text-gray-500">
          Open source on{" "}
          <Link
            href="https://github.com/denitdao/o-rly-collection"
            className="decoration-blue-400 decoration-2 hover:underline"
          >
            GitHub
          </Link>
          {" · "}
          <Link
            href="/metrics"
            className="decoration-blue-400 decoration-2 hover:underline"
          >
            Site metrics
          </Link>
        </p>
        <p className="mx-auto mt-2 font-mono text-gray-500">
          © {CURRENT_YEAR + " Created by "}
          <Link
            href="https://x.com/DChurchyn"
            className="decoration-blue-400 decoration-2 hover:underline"
          >
            DenITDao
          </Link>
        </p>
      </div>
    </footer>
  );
};

export default OrlyFooter;
