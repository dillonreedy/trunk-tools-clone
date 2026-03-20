import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/documents")({
  component: () => (
    <div className="p-8 text-slate-600">
      <h1 className="text-2xl font-bold text-[#172554]">Documents</h1>
    </div>
  ),
});
