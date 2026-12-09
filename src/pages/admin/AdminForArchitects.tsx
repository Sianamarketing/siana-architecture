import { useEffect, useRef, useState } from "react";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import AdminLayout from "@/components/admin/AdminLayout";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import { useToast } from "@/hooks/use-toast";
import { adminCardCls, adminInputCls, adminLabelCls } from "@/lib/adminUi";
import {
  blankResource,
  blankTool,
  FOR_ARCHITECTS_DEFAULTS,
  mergeForArchitects,
  RESOURCE_KIND_LABELS,
  slugify,
  type ArchitectResource,
  type ArchitectTool,
  type ForArchitectsContent,
  type ResourceKind,
  type ToolBadge,
} from "@/lib/forArchitects";

type PendingDelete = { kind: "tool" | "resource"; index: number } | null;

function pagesTable() {
  return (supabase as unknown as {
    from(table: string): {
      select(columns: string): {
        eq(column: string, value: string): {
          maybeSingle(): Promise<{ data: { content?: Partial<ForArchitectsContent> } | null }>;
        };
      };
      upsert(values: Record<string, unknown>, options: { onConflict: string }): Promise<{ error: { message: string } | null }>;
    };
  }).from("site_pages");
}

export default function AdminForArchitects() {
  const { toast } = useToast();
  const [content, setContent] = useState<ForArchitectsContent>(FOR_ARCHITECTS_DEFAULTS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pending, setPending] = useState<PendingDelete>(null);

  useEffect(() => {
    (async () => {
      const { data } = await pagesTable().select("content").eq("key", "for_architects").maybeSingle();
      setContent(mergeForArchitects(data?.content));
      setLoading(false);
    })();
  }, []);

  const save = async () => {
    setSaving(true);
    const payload = {
      checked: content.checked,
      tools: content.tools.map((tool) => ({ ...tool, slug: tool.slug || slugify(tool.name) })),
      resources: content.resources.map((resource) => ({ ...resource, slug: resource.slug || slugify(resource.name) })),
    };
    const { error } = await pagesTable().upsert(
      { key: "for_architects", content: payload, updated_at: new Date().toISOString() },
      { onConflict: "key" },
    );
    setSaving(false);
    if (error) {
      toast({ title: "Could not save", description: error.message, variant: "destructive" });
      return;
    }
    setContent(mergeForArchitects(payload));
    toast({ title: "For Architects saved", description: "Tools and resources are updated on the public site." });
  };

  const confirmDelete = () => {
    if (!pending) return;
    setContent((current) => {
      if (pending.kind === "tool") {
        return { ...current, tools: current.tools.filter((_, index) => index !== pending.index) };
      }
      return { ...current, resources: current.resources.filter((_, index) => index !== pending.index) };
    });
    setPending(null);
  };

  return (
    <AdminLayout>
      <div className="px-6 lg:px-10 py-10 max-w-[960px]">
        <div className="mb-8">
          <h1 className="font-display text-ink" style={{ fontSize: "clamp(1.8rem, 3.2vw, 2.8rem)", fontWeight: 400, lineHeight: 1 }}>
            For Architects
          </h1>
          <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-ink-muted">
            Tools and resources on the public shelf. Saving replaces those two lists. The three guides stay in the site copy.
          </p>
        </div>

        {loading ? (
          <div className="flex items-center gap-3 text-ink-muted text-[12px]">
            <Loader2 className="w-4 h-4 animate-spin" /> Loading…
          </div>
        ) : (
          <div className="space-y-8">
            <label className={adminLabelCls}>
              Prices last checked
              <input
                type="date"
                className={`${adminInputCls} mt-2 max-w-xs`}
                value={content.checked}
                onChange={(event) => setContent({ ...content, checked: event.target.value })}
              />
            </label>

            <section className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-ink text-[1.6rem]">Tools</h2>
                <button type="button" onClick={() => setContent({ ...content, tools: [...content.tools, blankTool()] })} className="inline-flex items-center gap-2 text-[11px] tracking-tag uppercase text-ink">
                  <Plus className="w-3.5 h-3.5" /> Add tool
                </button>
              </div>
              {content.tools.map((tool, index) => (
                <ToolEditor
                  key={`tool-${index}`}
                  tool={tool}
                  onChange={(next) => setContent({ ...content, tools: content.tools.map((row, i) => (i === index ? next : row)) })}
                  onDelete={() => setPending({ kind: "tool", index })}
                />
              ))}
            </section>

            <section className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-ink text-[1.6rem]">Resources</h2>
                <button type="button" onClick={() => setContent({ ...content, resources: [...content.resources, blankResource()] })} className="inline-flex items-center gap-2 text-[11px] tracking-tag uppercase text-ink">
                  <Plus className="w-3.5 h-3.5" /> Add resource
                </button>
              </div>
              {content.resources.map((resource, index) => (
                <ResourceEditor
                  key={`resource-${index}`}
                  resource={resource}
                  onChange={(next) => setContent({ ...content, resources: content.resources.map((row, i) => (i === index ? next : row)) })}
                  onDelete={() => setPending({ kind: "resource", index })}
                />
              ))}
            </section>

            <button
              type="button"
              onClick={save}
              disabled={saving}
              className="text-[11px] tracking-tag uppercase text-background px-5 py-2.5 disabled:opacity-50 press"
              style={{ background: "hsl(var(--ink))" }}
            >
              {saving ? "Saving…" : "Save changes"}
            </button>
          </div>
        )}
      </div>
      <ConfirmDialog
        open={Boolean(pending)}
        onOpenChange={(open) => { if (!open) setPending(null); }}
        title="Remove this entry?"
        description="It disappears from the public list the next time you save."
        confirmLabel="Remove"
        destructive
        onConfirm={confirmDelete}
      />
    </AdminLayout>
  );
}

function ToolEditor({ tool, onChange, onDelete }: { tool: ArchitectTool; onChange: (tool: ArchitectTool) => void; onDelete: () => void }) {
  const set = (patch: Partial<ArchitectTool>) => onChange({ ...tool, ...patch });
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const openIfBlank = useRef(!tool.name);
  useEffect(() => {
    if (detailsRef.current && openIfBlank.current) detailsRef.current.open = true;
  }, []);
  return (
    <details ref={detailsRef} className={adminCardCls}>
      <summary className="cursor-pointer font-display text-ink text-[1.2rem]">{tool.name || "New tool"}</summary>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
        <Field label="Name" value={tool.name} onChange={(name) => set({ name })} />
        <Field label="Category" value={tool.category} onChange={(category) => set({ category })} />
        <Field label="Price" value={tool.pricing} onChange={(pricing) => set({ pricing })} />
        <label className={adminLabelCls}>
          Label
          <select className={`${adminInputCls} mt-2`} value={tool.badge} onChange={(event) => set({ badge: event.target.value as ToolBadge })}>
            <option value="">None</option>
            <option value="featured">Featured</option>
            <option value="sponsored">Sponsored</option>
          </select>
        </label>
        <Field label="Official site" value={tool.url} onChange={(url) => set({ url })} />
        <Field label="Price source" value={tool.sourceUrl} onChange={(sourceUrl) => set({ sourceUrl })} />
        <label className={adminLabelCls}>
          Price checked
          <input type="date" className={`${adminInputCls} mt-2`} value={tool.checked} onChange={(event) => set({ checked: event.target.value })} />
        </label>
        <label className={`${adminLabelCls} md:col-span-2`}>
          Short take
          <textarea className={`${adminInputCls} mt-2 min-h-28`} value={tool.summary} onChange={(event) => set({ summary: event.target.value })} />
        </label>
      </div>
      <button type="button" onClick={onDelete} className="inline-flex items-center gap-2 text-[11px] tracking-tag uppercase text-ink-muted">
        <Trash2 className="w-3.5 h-3.5" /> Remove
      </button>
    </details>
  );
}

function ResourceEditor({ resource, onChange, onDelete }: { resource: ArchitectResource; onChange: (resource: ArchitectResource) => void; onDelete: () => void }) {
  const set = (patch: Partial<ArchitectResource>) => onChange({ ...resource, ...patch });
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const openIfBlank = useRef(!resource.name);
  useEffect(() => {
    if (detailsRef.current && openIfBlank.current) detailsRef.current.open = true;
  }, []);
  return (
    <details ref={detailsRef} className={adminCardCls}>
      <summary className="cursor-pointer font-display text-ink text-[1.2rem]">{resource.name || "New resource"}</summary>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
        <Field label="Name" value={resource.name} onChange={(name) => set({ name })} />
        <label className={adminLabelCls}>
          Kind
          <select className={`${adminInputCls} mt-2`} value={resource.kind} onChange={(event) => set({ kind: event.target.value as ResourceKind })}>
            {(Object.keys(RESOURCE_KIND_LABELS) as ResourceKind[]).map((kind) => (
              <option key={kind} value={kind}>{RESOURCE_KIND_LABELS[kind]}</option>
            ))}
          </select>
        </label>
        <Field label="Official site" value={resource.url} onChange={(url) => set({ url })} />
        <Field label="Source" value={resource.sourceUrl} onChange={(sourceUrl) => set({ sourceUrl })} />
        <label className={`${adminLabelCls} md:col-span-2`}>
          Note
          <textarea className={`${adminInputCls} mt-2 min-h-28`} value={resource.summary} onChange={(event) => set({ summary: event.target.value })} />
        </label>
      </div>
      <button type="button" onClick={onDelete} className="inline-flex items-center gap-2 text-[11px] tracking-tag uppercase text-ink-muted">
        <Trash2 className="w-3.5 h-3.5" /> Remove
      </button>
    </details>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className={adminLabelCls}>
      {label}
      <input className={`${adminInputCls} mt-2`} value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}
