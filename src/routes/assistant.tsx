import { createFileRoute } from "@tanstack/react-router";
import { SideNavBar } from "../components/SideNavBar";

export const Route = createFileRoute("/assistant")({
  component: AiQAAssistant,
});

// ── Inline SVG icons ──────────────────────────────────────────────────────────

function UserIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
      <circle cx="8" cy="5" r="3" />
      <path d="M2 14c0-3.3 2.7-6 6-6s6 2.7 6 6" strokeWidth="0" />
    </svg>
  );
}

function BoltIcon({ color = "white" }: { color?: string }) {
  return (
    <svg width="14" height="18" viewBox="0 0 14 18" fill="none" aria-hidden>
      <path d="M8 0L0 10h6L4 18 14 7H8L10 0z" fill={color} />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="13" height="12" viewBox="0 0 13 12" fill="none" aria-hidden>
      <path
        d="M1 6l4 4 7-8"
        stroke="#005047"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PaperclipIcon() {
  return (
    <svg width="12" height="20" viewBox="0 0 12 20" fill="none" aria-hidden>
      <path
        d="M11 7.5V14a5 5 0 0 1-10 0V5a3 3 0 0 1 6 0v8.5a1 1 0 0 1-2 0V7"
        stroke="#747780"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M8 2v12M3 7l5-5 5 5"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CadFileIcon() {
  return (
    <svg width="7" height="11" viewBox="0 0 7 11" fill="none" aria-hidden>
      <path
        d="M1 1h4l2 2v7a.5.5 0 0 1-.5.5H1A.5.5 0 0 1 .5 10V1.5A.5.5 0 0 1 1 1Z"
        stroke="#747780"
        strokeWidth="1"
        fill="none"
      />
      <path d="M5 1v2.5H7" stroke="#747780" strokeWidth="1" />
    </svg>
  );
}

function DocIcon() {
  return (
    <svg width="9" height="12" viewBox="0 0 9 12" fill="none" aria-hidden>
      <path
        d="M1 1h5.5L8.5 4V11a.5.5 0 0 1-.5.5H1A.5.5 0 0 1 .5 11V1.5A.5.5 0 0 1 1 1Z"
        stroke="#747780"
        strokeWidth="1"
        fill="none"
      />
      <path d="M6 1v3.5H9" stroke="#747780" strokeWidth="1" />
    </svg>
  );
}

function SheetIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <rect x=".5" y=".5" width="11" height="11" rx=".5" stroke="#747780" />
      <line x1="0" y1="4" x2="12" y2="4" stroke="#747780" strokeWidth="1" />
      <line x1="0" y1="8" x2="12" y2="8" stroke="#747780" strokeWidth="1" />
      <line x1="5" y1="0" x2="5" y2="12" stroke="#747780" strokeWidth="1" />
    </svg>
  );
}

function AiSidebarIcon() {
  return (
    <svg width="16" height="20" viewBox="0 0 16 20" fill="none" aria-hidden>
      <path d="M9 0L0 11h7l-2 9L16 9H9L11 0z" fill="white" />
    </svg>
  );
}

// ── Page component ────────────────────────────────────────────────────────────

function AiQAAssistant() {
  return (
    <div className="min-h-screen bg-[#f9f9fd] flex font-[Inter,sans-serif]">
      <SideNavBar />

      {/* Main content canvas */}
      <div className="pl-[256px] flex-1 flex min-h-screen">
        {/* Center chat column */}
        <div className="flex-1 max-w-[896px] border-r border-[rgba(196,198,208,0.15)] flex flex-col relative px-[32px] py-[24px]">
          {/* Header */}
          <div className="pb-[48px]">
            <div className="pt-[32px] flex flex-col gap-[8px]">
              <p className="font-bold text-[10px] text-[#747780] tracking-[2px] uppercase leading-[15px]">
                AI ANALYSIS ENGINE v4.2
              </p>
              <h1 className="font-bold text-[30px] text-[#001736] tracking-[-0.75px] leading-[36px]">
                Structural Integrity Query
              </h1>
            </div>
          </div>

          {/* Chat messages */}
          <div className="flex-1 flex flex-col gap-[40px] pb-[128px] overflow-y-auto">
            {/* User question */}
            <div className="flex gap-[24px] items-start">
              <div className="w-[40px] h-[40px] bg-[#e7e8eb] rounded-[12px] flex items-center justify-center shrink-0 text-[#475569]">
                <UserIcon />
              </div>
              <div className="pt-[8px] pr-[14px]">
                <p className="text-[16px] font-medium text-[#191c1e] leading-[26px]">
                  Based on the current CAD revisions, what is the specified load-bearing
                  capacity for the cantilevered section of the North Wing, and are there
                  any discrepancies with the 04-B structural report?
                </p>
              </div>
            </div>

            {/* AI response */}
            <div className="flex gap-[24px] items-start">
              <div className="w-[40px] h-[40px] bg-[#001736] rounded-[12px] flex items-center justify-center shrink-0 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]">
                <BoltIcon />
              </div>
              <div className="flex flex-col gap-[24px] pt-[8px] w-[575px]">
                {/* Response card */}
                <div className="bg-white border border-[rgba(196,198,208,0.1)] rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] p-[25px] flex flex-col gap-[16px]">
                  <p className="text-[16px] text-[#191c1e] leading-[26px]">
                    Analysis of the North Wing cantilevered section (Grid-Ref: NW-12 to
                    NW-18) indicates a specified live load capacity of{" "}
                    <span className="font-bold text-[#b02e00]">3.5 kN/m²</span> [1].
                  </p>
                  <p className="text-[16px] text-[#191c1e] leading-[26px]">
                    However, a discrepancy was identified. The 04-B structural report,
                    dated October 12, references a reinforcement schedule that only
                    accounts for a{" "}
                    <span className="font-bold text-[#b02e00]">2.8 kN/m²</span> capacity
                    [2]. This 20% variance appears to stem from the change in steel grade
                    specified in the most recent CAD revision vs the initial procurement
                    ledger [3].
                  </p>
                  {/* Verification banner */}
                  <div className="bg-[rgba(151,243,226,0.3)] border border-[rgba(122,215,198,0.2)] rounded-[4px] px-[13px] py-[10px] flex items-center gap-[8px]">
                    <CheckIcon />
                    <span className="font-bold text-[12px] text-[#005047] tracking-[0.6px] uppercase leading-[16px]">
                      Verification: Technical Ledger Sync Required
                    </span>
                  </div>
                </div>

                {/* Footnotes */}
                <div className="flex flex-col gap-[8px]">
                  {[
                    { ref: "[1]", text: "CAD_REV_08-23: Section Detail NW-C1" },
                    { ref: "[2]", text: "STR_RPT_04-B: P.42 Paragraph 3.1" },
                    { ref: "[3]", text: "PRO_SCH_FINAL: Steel Specs Row 812" },
                  ].map(({ ref, text }) => (
                    <div
                      key={ref}
                      className="bg-[#f3f3f7] rounded-[2px] h-[32px] flex items-center gap-[12px] px-[16px]"
                    >
                      <span className="font-bold text-[12px] text-[#001736] leading-[16px] w-[16px] shrink-0">
                        {ref}
                      </span>
                      <span className="font-medium text-[12px] text-[#747780] leading-[16px]">
                        {text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Floating input bar */}
          <div className="absolute bottom-[32px] left-[32px] right-[39px]">
            <div className="backdrop-blur-[10px] bg-[rgba(255,255,255,0.85)] border border-[rgba(196,198,208,0.2)] rounded-[16px] flex items-center gap-[16px] p-[9px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]">
              <div className="flex-1 px-[16px] py-[12px]">
                <div className="px-[12px] py-[10px]">
                  <p className="text-[16px] text-[rgba(116,119,128,0.6)] leading-normal">
                    Ask about project specs, CAD anomalies, or safety logs...
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-[8px] pr-[8px]">
                <button
                  type="button"
                  className="p-[8px] flex items-center justify-center"
                  aria-label="Attach file"
                >
                  <PaperclipIcon />
                </button>
                <button
                  type="button"
                  className="bg-[#001736] rounded-[8px] p-[12px] flex items-center justify-center hover:bg-[#002b5b] transition-colors"
                  aria-label="Send"
                >
                  <SendIcon />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right sidebar — Sources */}
        <div className="w-[320px] bg-[#f3f3f7] flex flex-col shrink-0">
          {/* Sources header */}
          <div className="border-b border-[rgba(196,198,208,0.15)] px-[24px] pt-[24px] pb-[25px] flex items-center justify-between">
            <h2 className="font-bold text-[14px] text-[#001736] tracking-[1.4px] uppercase leading-[20px]">
              Referenced Sources
            </h2>
            <span className="bg-[#d6e3ff] rounded-[12px] px-[8px] py-[2px] font-bold text-[10px] text-[#001b3d] leading-[15px]">
              03 FILES
            </span>
          </div>

          {/* Source cards */}
          <div className="flex-1 flex flex-col gap-[24px] p-[24px] overflow-y-auto">
            {/* Source 1 — CAD */}
            <div className="flex flex-col gap-[12px]">
              <div className="flex items-center gap-[8px]">
                <CadFileIcon />
                <span className="font-bold text-[12px] text-[#747780] tracking-[0.6px] uppercase leading-[16px]">
                  Source [1]
                </span>
              </div>
              <div className="bg-white border border-[rgba(196,198,208,0.2)] rounded-[4px] overflow-hidden">
                {/* CAD thumbnail placeholder */}
                <div className="h-[128px] bg-[#e2e8f0] relative">
                  {/* Simulated grid lines */}
                  <div className="absolute inset-0 opacity-30 flex flex-col justify-between py-3 px-4">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="h-px bg-[#94a3b8] w-full" />
                    ))}
                  </div>
                  <div className="absolute inset-0 opacity-30 flex justify-between px-4">
                    {[...Array(8)].map((_, i) => (
                      <div key={i} className="w-px bg-[#94a3b8] h-full" />
                    ))}
                  </div>
                  {/* Red border overlay */}
                  <div className="absolute inset-[16px] border-2 border-[rgba(176,46,0,0.5)]" />
                </div>
                <div className="p-[12px] flex flex-col gap-[4px]">
                  <p className="font-bold text-[11px] text-[#001736] leading-[16.5px]">
                    CAD_REV_08-23.dwg
                  </p>
                  <p className="text-[10px] text-[#747780] leading-[12.5px]">
                    North Wing Section C1: Load Specifications Table
                  </p>
                </div>
              </div>
            </div>

            {/* Source 2 — PDF */}
            <div className="flex flex-col gap-[12px]">
              <div className="flex items-center gap-[8px]">
                <DocIcon />
                <span className="font-bold text-[12px] text-[#747780] tracking-[0.6px] uppercase leading-[16px]">
                  Source [2]
                </span>
              </div>
              <div className="bg-white border border-[rgba(196,198,208,0.2)] rounded-[4px] p-[17px] flex flex-col gap-[12px]">
                <p className="font-bold text-[11px] text-[#001736] leading-[16.5px]">
                  STR_RPT_04-B.pdf (P.42)
                </p>
                <div className="bg-[#f3f3f7] border-l-2 border-[#b02e00] rounded-[2px] pl-[10px] pr-[8px] py-[8px]">
                  <p className="text-[10px] text-[#43474f] leading-[16.25px]">
                    "...Calculated maximum live load for the cantilever support remains
                    fixed at 2.8kN/m² based on ASTM Grade 40 reinforcement..."
                  </p>
                </div>
              </div>
            </div>

            {/* Source 3 — Spreadsheet */}
            <div className="flex flex-col gap-[12px]">
              <div className="flex items-center gap-[8px]">
                <SheetIcon />
                <span className="font-bold text-[12px] text-[#747780] tracking-[0.6px] uppercase leading-[16px]">
                  Source [3]
                </span>
              </div>
              <div className="bg-white border border-[rgba(196,198,208,0.2)] rounded-[4px] p-[17px] flex flex-col gap-[12px]">
                <p className="font-bold text-[11px] text-[#001736] leading-[16.5px]">
                  PRO_SCH_FINAL.xlsx
                </p>
                <div className="grid grid-cols-2 gap-[4px]">
                  <div className="bg-[#f3f3f7] p-[4px]">
                    <p className="font-bold text-[9px] text-[#747780] uppercase leading-[13.5px]">
                      REBAR GRADE
                    </p>
                  </div>
                  <div className="bg-[#e7e8eb] p-[4px]">
                    <p className="font-bold text-[9px] text-[#191c1e] uppercase leading-[13.5px]">
                      GRADE 60
                    </p>
                  </div>
                  <div className="bg-[#f3f3f7] p-[4px]">
                    <p className="font-bold text-[9px] text-[#747780] uppercase leading-[13.5px]">
                      SUPPLIER
                    </p>
                  </div>
                  <div className="bg-[#e7e8eb] p-[4px]">
                    <p className="font-bold text-[9px] text-[#191c1e] uppercase leading-[13.5px]">
                      TITAN STEEL
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar footer — Executive Assurance */}
          <div className="bg-[#001736] p-[24px] flex flex-col gap-[15px]">
            <div className="flex items-center gap-[12px]">
              <AiSidebarIcon />
              <span className="font-bold text-[10px] text-white tracking-[1px] uppercase leading-[15px]">
                Executive Assurance
              </span>
            </div>
            <p className="text-[11px] text-white opacity-80 leading-[17.88px]">
              Traceability audit confirmed. All cited data points are linked to the
              project's immutable technical ledger.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
