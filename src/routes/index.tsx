import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: () => (
    <div className="p-8 text-slate-600">
      <h1 className="text-2xl font-bold text-[#172554]">Executive Dashboard</h1>
    </div>
  ),
});
