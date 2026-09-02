import { Download, ExternalLink, FileText, FolderOpen } from "lucide-react";
import { MATERIALS } from "@/lib/data";

export default function MaterialsPage() {
  const fileCount = MATERIALS.reduce((total, group) => total + group.files.length, 0);

  return (
    <div className="space-y-6">
      <div>
        <p className="label">{fileCount} resources available</p>
        <h2 className="mt-1 font-serif text-2xl text-ink">Course materials</h2>
        <p className="mt-2 max-w-xl text-sm text-ink-muted">Study notes, videos, and resources from your healing and deliverance sessions.</p>
      </div>

      <div className="space-y-4">
        {MATERIALS.map((group) => (
          <section key={group.session} className="card">
            <div className="flex items-start gap-3">
              <FolderOpen className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <h3 className="text-sm font-medium leading-6 text-ink">{group.session}</h3>
            </div>
            <div className="mt-4 divide-y divide-secondary/30">
              {group.files.map((file) => {
                const isDrive = file.type === "drive";
                return (
                  <div key={file.name} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                    <FileText className="h-4 w-4 shrink-0 text-ink-muted" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm text-ink">{file.name}</p>
                      <p className="mt-0.5 text-xs text-ink-muted">{file.meta}</p>
                    </div>
                    <button className="inline-flex items-center gap-1.5 rounded-full border border-secondary px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:border-accent hover:bg-tan/20">
                      {isDrive ? <ExternalLink className="h-3.5 w-3.5" /> : <Download className="h-3.5 w-3.5" />}
                      {isDrive ? "Open" : "Download"}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}