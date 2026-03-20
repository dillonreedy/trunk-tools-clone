import { Link } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";

// Placeholder sync function — swap for your real API call
async function syncAll(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 1000));
}

const NAV_LINKS = [
  { label: "Documents", to: "/documents" },
  { label: "Insights", to: "/insights" },
  { label: "Safety", to: "/safety" },
] as const;

export function DashboardHeader() {
  const { mutate: handleSyncAll, isPending } = useMutation({
    mutationFn: syncAll,
  });

  return (
    <header
      className="
        sticky top-0 z-50
        flex items-center justify-between
        px-8 h-14
        backdrop-blur-[6px] bg-white/80
        shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]
      "
    >
      {/* Left: Brand + Nav */}
      <div className="flex items-center gap-8">
        {/* Brand */}
        <Link
          to="/"
          className="text-[#172554] text-[18px] font-bold leading-[28px] whitespace-nowrap font-inter"
        >
          Blueprint Executive
        </Link>

        {/* Navigation links */}
        <nav className="flex items-end gap-6 h-[26px]">
          {NAV_LINKS.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              className="flex flex-col items-start self-stretch text-[14px] font-medium leading-[20px] text-[#475569] font-inter pb-[6px]"
              activeProps={{
                className:
                  "flex flex-col items-start self-stretch text-[14px] font-medium leading-[20px] text-[#1e3a8a] font-inter pb-[6px] border-b-2 border-[#1e3a8a]",
              }}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Right: Action buttons */}
      <div className="flex items-center gap-4">
        {/* Notification bell */}
        <button
          type="button"
          aria-label="Notifications"
          className="p-2 opacity-80 hover:opacity-100 transition-opacity"
        >
          <BellIcon className="w-4 h-5" />
        </button>

        {/* History */}
        <button
          type="button"
          aria-label="History"
          className="p-2 opacity-80 hover:opacity-100 transition-opacity"
        >
          <HistoryIcon className="w-[18px] h-[18px]" />
        </button>

        {/* Sync All */}
        <div className="pl-2">
          <button
            type="button"
            onClick={() => handleSyncAll()}
            disabled={isPending}
            className="
              bg-[#e7e8eb] text-[#001736]
              px-4 py-[6px] rounded-[2px]
              text-[12px] font-bold tracking-[1.2px] uppercase leading-[16px]
              hover:bg-[#d8d9dc] transition-colors
              disabled:opacity-60 disabled:cursor-not-allowed
            "
          >
            {isPending ? "Syncing…" : "Sync All"}
          </button>
        </div>
      </div>
    </header>
  );
}

function BellIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 14 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M7 18c1.1 0 2-.9 2-2H5a2 2 0 0 0 2 2zm6-5V8c0-3.07-1.63-5.64-4.5-6.32V1a1.5 1.5 0 0 0-3 0v.68C2.63 2.36 1 4.92 1 8v5L0 14v1h14v-1l-1-1z"
        fill="currentColor"
      />
    </svg>
  );
}

function HistoryIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M9 0a9 9 0 1 0 0 18A9 9 0 0 0 9 0zm0 2a7 7 0 1 1 0 14A7 7 0 0 1 9 2z"
        fill="currentColor"
      />
      <path
        d="M9.5 4H8v5.25l4.28 2.54.72-1.21-3.5-2.08V4z"
        fill="currentColor"
      />
      <path
        d="M2 9H0l3 3 3-3H4A5 5 0 0 1 9 4V2a7 7 0 0 0-7 7z"
        fill="currentColor"
      />
    </svg>
  );
}
