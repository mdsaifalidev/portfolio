import { Info, Lightbulb, TriangleAlert } from "lucide-react";
import { Rich } from "@/components/ui/Rich";
import { cn } from "@/lib/utils";

const calloutStyles = {
  note: { Icon: Info, bg: "bg-surface", iconColor: "text-accent" },
  tip: { Icon: Lightbulb, bg: "bg-surface", iconColor: "text-accent" },
  warning: { Icon: TriangleAlert, bg: "bg-warn/10", iconColor: "text-warn" },
};

export function Callout({
  type = "note",
  title,
  children,
}: {
  type?: keyof typeof calloutStyles;
  title?: string;
  children: React.ReactNode;
}) {
  const { Icon, bg, iconColor } = calloutStyles[type];
  return (
    <aside className={cn("my-6 flex gap-3 p-4 text-step-0 leading-relaxed", bg)}>
      <Icon className={cn("mt-0.5 size-4 shrink-0", iconColor)} aria-hidden="true" />
      <div>
        {title && <p className="mb-1 font-medium text-text">{title}</p>}
        <div className="[&>p]:m-0 [&>p+p]:mt-2">{children}</div>
      </div>
    </aside>
  );
}

/** Grid of headline numbers. `value` supports **metric** highlighting via <Rich>. */
export function Metrics({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="my-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
      {items.map((m) => (
        <div key={m.label} className="bg-surface p-4">
          <dt className="text-step-0 text-muted">{m.label}</dt>
          <dd className="num mt-1 text-step-2 leading-tight font-semibold tracking-[-0.015em] text-text">
            <Rich text={m.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Figure({ caption, children }: { caption?: string; children: React.ReactNode }) {
  return (
    <figure className="my-8">
      {children}
      {caption && <figcaption className="mt-3 text-center text-step-0 text-muted">{caption}</figcaption>}
    </figure>
  );
}
