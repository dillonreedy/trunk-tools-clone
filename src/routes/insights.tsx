import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/insights")({
  component: () => (
    <div className="p-8 text-slate-600">
      <h1 className="text-2xl font-bold text-[#172554]">Insights</h1>
    </div>
  ),
});
