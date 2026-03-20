import { Link, useRouter } from "@tanstack/react-router";

function BoltIcon({ size = 14, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 1.3)}
      viewBox="0 0 14 18"
      fill="none"
      aria-hidden
    >
      <path d="M8 0L0 10h6L4 18 14 7H8L10 0z" fill={color} />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden>
      <rect x="1" y="1" width="7" height="7" rx="1" />
      <rect x="10" y="1" width="7" height="7" rx="1" />
      <rect x="1" y="10" width="7" height="7" rx="1" />
      <rect x="10" y="10" width="7" height="7" rx="1" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path d="M17 2H3a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h8.5l3.5 3v-3H17a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1Z" />
    </svg>
  );
}

function NetworkIcon() {
  return (
    <svg width="24" height="23" viewBox="0 0 24 23" fill="none" aria-hidden>
      <circle cx="12" cy="3" r="2.5" fill="currentColor" />
      <circle cx="3" cy="18" r="2.5" fill="currentColor" />
      <circle cx="21" cy="18" r="2.5" fill="currentColor" />
      <path
        d="M12 5.5L4.5 15.5M12 5.5L19.5 15.5M5.5 18H18.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GearIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M10 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm0 1.5a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z"
      />
      <path d="M8.5 1.5a.5.5 0 0 0-.49.4l-.38 1.6a6 6 0 0 0-1.3.76l-1.56-.58a.5.5 0 0 0-.58.23L3.17 5.58a.5.5 0 0 0 .1.62l1.27 1.05a6.3 6.3 0 0 0 0 1.5L3.27 9.8a.5.5 0 0 0-.1.62l1.52 2.57a.5.5 0 0 0 .58.23l1.56-.58c.4.3.84.55 1.3.76l.38 1.6c.1.23.27.4.49.4h3a.5.5 0 0 0 .49-.4l.38-1.6c.46-.2.9-.46 1.3-.76l1.56.58a.5.5 0 0 0 .58-.23l1.52-2.57a.5.5 0 0 0-.1-.62l-1.27-1.05a6.3 6.3 0 0 0 0-1.5l1.27-1.05a.5.5 0 0 0 .1-.62L16.83 3.9a.5.5 0 0 0-.58-.23l-1.56.58a6 6 0 0 0-1.3-.76l-.38-1.6A.5.5 0 0 0 12.5 1.5h-4Z" />
    </svg>
  );
}

function QuestionIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
      <circle cx="10" cy="10" r="8.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M8 8a2 2 0 1 1 3.46 1.35C10.8 10 10 10.5 10 11.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="10" cy="14" r="1" fill="currentColor" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden>
      <path d="M4 1v6M1 4h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function SideNavBar() {
  const router = useRouter();
  const path = router.state.location.pathname;

  const isActive = (to: string, exact = false) =>
    exact ? path === to : path === to || path.startsWith(to + "/");

  const navCls = (to: string, exact = false) =>
    `flex items-center gap-[12px] py-[12px] pl-[16px] rounded-[2px] w-full transition-colors ${
      isActive(to, exact)
        ? "bg-white border-r-4 border-[#1e3a8a] pr-[12px]"
        : "pr-[16px] hover:bg-white/60"
    }`;

  const iconCls = (to: string, exact = false) =>
    isActive(to, exact) ? "text-[#1e3a8a]" : "text-[#64748b]";

  const labelCls = (to: string, exact = false) =>
    `font-bold text-[10px] tracking-[0.5px] uppercase leading-[15px] ${
      isActive(to, exact) ? "text-[#1e3a8a]" : "text-[#64748b]"
    }`;

  return (
    <aside className="fixed left-0 top-0 h-screen w-[256px] bg-[#f8fafc] border-r border-[rgba(226,232,240,0.5)] flex flex-col z-50">
      <div className="flex flex-col gap-[33px] p-[24px]">
        {/* Logo */}
        <div className="flex items-center gap-[12px]">
          <div className="w-[32px] h-[32px] bg-[#001736] rounded-[2px] flex items-center justify-center shrink-0">
            <BoltIcon size={12} color="white" />
          </div>
          <span className="font-bold text-[20px] text-[#172554] tracking-[-1px] leading-[28px]">
            Blueprint AI
          </span>
        </div>

        {/* New Project button */}
        <button
          type="button"
          className="flex items-center justify-center gap-[8px] w-full bg-[#002b5b] rounded-[4px] px-[16px] py-[12px] hover:bg-[#003570] transition-colors"
        >
          <PlusIcon />
          <span className="font-bold text-[10px] text-white tracking-[0.5px] uppercase leading-[15px]">
            New Project
          </span>
        </button>

        {/* Main nav */}
        <nav className="flex flex-col gap-[4px]">
          <Link to="/" className={navCls("/", true)}>
            <span className={iconCls("/", true)}>
              <GridIcon />
            </span>
            <span className={labelCls("/", true)}>Dashboard</span>
          </Link>
          <Link to="/assistant" className={navCls("/assistant")}>
            <span className={iconCls("/assistant")}>
              <ChatIcon />
            </span>
            <span className={labelCls("/assistant")}>Q&amp;A Assistant</span>
          </Link>
          <Link to="/integrations" className={navCls("/integrations")}>
            <span className={iconCls("/integrations")}>
              <NetworkIcon />
            </span>
            <span className={labelCls("/integrations")}>Integrations</span>
          </Link>
        </nav>
      </div>

      {/* Footer nav */}
      <div className="mt-auto border-t border-[rgba(226,232,240,0.5)] px-[24px] py-[24px]">
        <nav className="flex flex-col gap-[4px]">
          <div className="flex items-center gap-[12px] px-[16px] py-[8px] text-[#64748b] cursor-pointer hover:text-[#475569]">
            <GearIcon />
            <span className="font-bold text-[10px] tracking-[0.5px] uppercase leading-[15px]">
              Settings
            </span>
          </div>
          <div className="flex items-center gap-[12px] px-[16px] py-[8px] text-[#64748b] cursor-pointer hover:text-[#475569]">
            <QuestionIcon />
            <span className="font-bold text-[10px] tracking-[0.5px] uppercase leading-[15px]">
              Support
            </span>
          </div>
        </nav>
      </div>
    </aside>
  );
}
