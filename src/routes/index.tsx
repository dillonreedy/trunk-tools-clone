import { createFileRoute } from "@tanstack/react-router";
import { SideNavBar } from "../components/SideNavBar";

export const Route = createFileRoute("/")({
  component: ExecutiveDashboard,
});

const STATS = [
  { label: "Active Projects", value: "24", delta: "+3 this week" },
  { label: "Open Queries", value: "138", delta: "+12 today" },
  { label: "Integrations", value: "7", delta: "All synced" },
  { label: "Issues Flagged", value: "4", delta: "Needs review" },
];

const RECENT_QUERIES = [
  {
    id: "Q-091",
    title: "North Wing cantilevered load capacity vs 04-B structural report",
    project: "Tower A — North Wing",
    time: "2 min ago",
    status: "Discrepancy Found",
    statusColor: "text-[#b02e00] bg-[rgba(176,46,0,0.08)]",
  },
  {
    id: "Q-090",
    title: "Concrete mix specification per latest CAD revision on Level 3",
    project: "Tower A — Core",
    time: "18 min ago",
    status: "Verified",
    statusColor: "text-[#005047] bg-[rgba(0,80,71,0.08)]",
  },
  {
    id: "Q-089",
    title: "Fire suppression riser diameter compliance with NFPA 13",
    project: "Tower B — MEP",
    time: "1 hr ago",
    status: "Verified",
    statusColor: "text-[#005047] bg-[rgba(0,80,71,0.08)]",
  },
  {
    id: "Q-088",
    title: "Rebar procurement schedule alignment with structural drawings",
    project: "Tower A — North Wing",
    time: "3 hr ago",
    status: "In Review",
    statusColor: "text-[#475569] bg-[#e7e8eb]",
  },
  {
    id: "Q-087",
    title: "Curtain wall system thermal performance per energy model",
    project: "Tower B — Facade",
    time: "5 hr ago",
    status: "Verified",
    statusColor: "text-[#005047] bg-[rgba(0,80,71,0.08)]",
  },
];

function ExecutiveDashboard() {
  return (
    <div className="min-h-screen bg-[#f9f9fd] flex font-[Inter,sans-serif]">
      <SideNavBar />
      <main className="pl-[256px] flex-1 px-[48px] py-[40px]">
        {/* Page header */}
        <div className="mb-[40px]">
          <p className="font-bold text-[10px] text-[#747780] tracking-[2px] uppercase leading-[15px] mb-[8px]">
            BLUEPRINT AI — OVERVIEW
          </p>
          <h1 className="font-bold text-[30px] text-[#001736] tracking-[-0.75px] leading-[36px]">
            Executive Dashboard
          </h1>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-4 gap-[16px] mb-[40px]">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-white border border-[rgba(196,198,208,0.15)] rounded-[8px] p-[24px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
            >
              <p className="font-bold text-[10px] text-[#747780] tracking-[1px] uppercase leading-[15px] mb-[12px]">
                {stat.label}
              </p>
              <p className="font-bold text-[32px] text-[#001736] leading-[36px] tracking-[-0.5px] mb-[6px]">
                {stat.value}
              </p>
              <p className="text-[12px] text-[#747780] leading-[16px]">{stat.delta}</p>
            </div>
          ))}
        </div>

        {/* Recent queries */}
        <div className="bg-white border border-[rgba(196,198,208,0.15)] rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] overflow-hidden">
          <div className="flex items-center justify-between px-[24px] py-[20px] border-b border-[rgba(196,198,208,0.15)]">
            <h2 className="font-bold text-[14px] text-[#001736] tracking-[1.4px] uppercase leading-[20px]">
              Recent Queries
            </h2>
            <span className="bg-[#d6e3ff] rounded-[12px] px-[8px] py-[2px] font-bold text-[10px] text-[#001b3d] leading-[15px]">
              {RECENT_QUERIES.length} QUERIES
            </span>
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-[rgba(196,198,208,0.1)]">
                <th className="text-left px-[24px] py-[12px] font-bold text-[10px] text-[#747780] tracking-[0.6px] uppercase leading-[16px]">
                  ID
                </th>
                <th className="text-left px-[16px] py-[12px] font-bold text-[10px] text-[#747780] tracking-[0.6px] uppercase leading-[16px]">
                  Query
                </th>
                <th className="text-left px-[16px] py-[12px] font-bold text-[10px] text-[#747780] tracking-[0.6px] uppercase leading-[16px]">
                  Project
                </th>
                <th className="text-left px-[16px] py-[12px] font-bold text-[10px] text-[#747780] tracking-[0.6px] uppercase leading-[16px]">
                  Time
                </th>
                <th className="text-left px-[16px] py-[12px] font-bold text-[10px] text-[#747780] tracking-[0.6px] uppercase leading-[16px]">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {RECENT_QUERIES.map((query, i) => (
                <tr
                  key={query.id}
                  className={`border-b border-[rgba(196,198,208,0.08)] hover:bg-[#f9f9fd] transition-colors ${
                    i === RECENT_QUERIES.length - 1 ? "border-0" : ""
                  }`}
                >
                  <td className="px-[24px] py-[16px] font-bold text-[12px] text-[#001736] leading-[16px] w-[80px]">
                    {query.id}
                  </td>
                  <td className="px-[16px] py-[16px] text-[13px] text-[#191c1e] leading-[20px] max-w-[340px]">
                    {query.title}
                  </td>
                  <td className="px-[16px] py-[16px] text-[12px] text-[#747780] leading-[16px] whitespace-nowrap">
                    {query.project}
                  </td>
                  <td className="px-[16px] py-[16px] text-[12px] text-[#747780] leading-[16px] whitespace-nowrap">
                    {query.time}
                  </td>
                  <td className="px-[16px] py-[16px]">
                    <span
                      className={`inline-block px-[8px] py-[3px] rounded-[4px] font-bold text-[10px] tracking-[0.4px] uppercase leading-[15px] ${query.statusColor}`}
                    >
                      {query.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
