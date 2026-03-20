import { createFileRoute } from "@tanstack/react-router";
import { SideNavBar } from "../components/SideNavBar";

export const Route = createFileRoute("/integrations")({
  component: IntegrationsPage,
});

type Integration = {
  name: string;
  category: string;
  status: "Active" | "Inactive" | "Syncing";
  lastSync: string;
  description: string;
  iconBg: string;
  iconColor: string;
  abbr: string;
};

const INTEGRATIONS: Integration[] = [
  {
    name: "GitHub",
    category: "Version Control",
    status: "Active",
    lastSync: "2 min ago",
    description: "Pull request tracking, commit history, and branch management.",
    iconBg: "#191c1e",
    iconColor: "white",
    abbr: "GH",
  },
  {
    name: "AutoCAD",
    category: "CAD / Design",
    status: "Active",
    lastSync: "12 min ago",
    description: "Live sync of DWG revisions and drawing metadata to the ledger.",
    iconBg: "#b02e00",
    iconColor: "white",
    abbr: "AC",
  },
  {
    name: "Jira",
    category: "Project Management",
    status: "Active",
    lastSync: "1 hr ago",
    description: "Issue tracking, sprint boards, and milestone linking.",
    iconBg: "#0052cc",
    iconColor: "white",
    abbr: "JI",
  },
  {
    name: "Bluebeam",
    category: "Document Review",
    status: "Syncing",
    lastSync: "In progress…",
    description: "PDF markup sessions and punch list items.",
    iconBg: "#005b99",
    iconColor: "white",
    abbr: "BB",
  },
  {
    name: "Confluence",
    category: "Knowledge Base",
    status: "Active",
    lastSync: "3 hr ago",
    description: "Technical specifications, meeting notes, and project wikis.",
    iconBg: "#172554",
    iconColor: "white",
    abbr: "CF",
  },
  {
    name: "Procore",
    category: "Construction Mgmt",
    status: "Inactive",
    lastSync: "Never",
    description: "RFIs, submittals, and daily field logs.",
    iconBg: "#e7e8eb",
    iconColor: "#475569",
    abbr: "PC",
  },
];

const STATUS_STYLES: Record<Integration["status"], string> = {
  Active: "text-[#005047] bg-[rgba(0,80,71,0.08)]",
  Syncing: "text-[#001b3d] bg-[#d6e3ff]",
  Inactive: "text-[#475569] bg-[#e7e8eb]",
};

function IntegrationsPage() {
  const activeCount = INTEGRATIONS.filter((i) => i.status === "Active").length;

  return (
    <div className="min-h-screen bg-[#f9f9fd] flex font-[Inter,sans-serif]">
      <SideNavBar />
      <main className="pl-[256px] flex-1 px-[48px] py-[40px]">
        {/* Page header */}
        <div className="mb-[40px] flex items-end justify-between">
          <div>
            <p className="font-bold text-[10px] text-[#747780] tracking-[2px] uppercase leading-[15px] mb-[8px]">
              BLUEPRINT AI — CONNECTIONS
            </p>
            <h1 className="font-bold text-[30px] text-[#001736] tracking-[-0.75px] leading-[36px]">
              Integrations
            </h1>
          </div>
          <div className="flex items-center gap-[12px]">
            <span className="bg-[#d6e3ff] rounded-[12px] px-[10px] py-[4px] font-bold text-[10px] text-[#001b3d] leading-[15px]">
              {activeCount} ACTIVE
            </span>
            <button
              type="button"
              className="bg-[#001736] text-white font-bold text-[10px] tracking-[0.5px] uppercase leading-[15px] px-[16px] py-[10px] rounded-[4px] hover:bg-[#002b5b] transition-colors"
            >
              + Add Integration
            </button>
          </div>
        </div>

        {/* Integration cards grid */}
        <div className="grid grid-cols-3 gap-[16px]">
          {INTEGRATIONS.map((integration) => (
            <div
              key={integration.name}
              className="bg-white border border-[rgba(196,198,208,0.15)] rounded-[8px] p-[24px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] flex flex-col gap-[16px] hover:shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)] transition-shadow"
            >
              {/* Card header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-[12px]">
                  <div
                    className="w-[40px] h-[40px] rounded-[8px] flex items-center justify-center shrink-0"
                    style={{ backgroundColor: integration.iconBg }}
                  >
                    <span
                      className="font-bold text-[12px] leading-none"
                      style={{ color: integration.iconColor }}
                    >
                      {integration.abbr}
                    </span>
                  </div>
                  <div>
                    <p className="font-bold text-[14px] text-[#001736] leading-[20px]">
                      {integration.name}
                    </p>
                    <p className="font-bold text-[10px] text-[#747780] tracking-[0.4px] uppercase leading-[15px]">
                      {integration.category}
                    </p>
                  </div>
                </div>
                <span
                  className={`inline-block px-[8px] py-[3px] rounded-[4px] font-bold text-[10px] tracking-[0.4px] uppercase leading-[15px] ${STATUS_STYLES[integration.status]}`}
                >
                  {integration.status}
                </span>
              </div>

              {/* Description */}
              <p className="text-[13px] text-[#475569] leading-[20px] flex-1">
                {integration.description}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-[rgba(196,198,208,0.15)] pt-[16px]">
                <span className="text-[11px] text-[#747780] leading-[16px]">
                  Last sync: {integration.lastSync}
                </span>
                {integration.status === "Inactive" ? (
                  <button
                    type="button"
                    className="font-bold text-[10px] text-[#001736] tracking-[0.4px] uppercase leading-[15px] hover:text-[#1e3a8a] transition-colors"
                  >
                    Connect
                  </button>
                ) : (
                  <button
                    type="button"
                    className="font-bold text-[10px] text-[#747780] tracking-[0.4px] uppercase leading-[15px] hover:text-[#475569] transition-colors"
                  >
                    Configure
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
