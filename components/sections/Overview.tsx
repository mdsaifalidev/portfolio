import { ArrowRight } from "lucide-react";
import Link from "next/link";

// The datasheet's features: measured results from production systems, each traceable to a role or case study.
const features = [
  {
    value: "-30%",
    note: "internal search time across 5+ organizations, 100+ employees and 10,000+ documents (multi-tenant RAG)",
    href: "/projects/multi-tenant-rag",
    cta: "RAG case study",
  },
  {
    value: "-40%",
    note: "API integration time with a read-only MCP server on PyPI and npm (500+ downloads, 20+ developers)",
    href: "/projects/mcp-knowledge-server",
    cta: "MCP case study",
  },
  {
    value: "-20%",
    note: "p95 REST API latency in production, from database indexes and query rewrites",
    href: "#experience",
    cta: "HashCash experience",
  },
  {
    value: "5,000+",
    note: "API requests/day at 99.9% uptime across 6+ RabbitMQ microservices on Kubernetes (AWS)",
    href: "#experience",
    cta: "Ayanlabs microservices",
  },
  {
    value: "60%",
    note: "faster deployments with GitHub Actions CI/CD, raising test coverage to 80%+",
    href: "#experience",
    cta: "Ayanlabs CI/CD",
  },
  {
    value: "~40%",
    note: "faster page loads via PostgreSQL tuning, Redis caching and TanStack Query (plus 1,000+ Stripe orders)",
    href: "#experience",
    cta: "Sasefied experience",
  },
];

function ProofNote({ note, href, cta }: { note: string; href: string; cta: string }) {
  const linkClass = "pressable link inline-flex items-center gap-1 text-step-1 font-semibold whitespace-nowrap";
  const content = (
    <>
      {cta}
      <ArrowRight className="size-4" aria-hidden="true" />
    </>
  );

  return (
    <>
      {note}{" "}
      {href.startsWith("/") ? (
        <Link href={href} className={linkClass}>
          {content}
        </Link>
      ) : (
        <a href={href} className={linkClass}>
          {content}
        </a>
      )}
    </>
  );
}

export function Overview() {
  return (
    <section id="overview" aria-labelledby="overview-heading" className="mx-auto max-w-[90rem] px-5 pt-28 pb-28 sm:px-8 lg:px-12 lg:pt-36 lg:pb-36">
      <div data-reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2 id="overview-heading" className="condensed part-title lg:col-span-7">
          Measured, not claimed
        </h2>
        <p className="max-w-[34ch] lg:col-span-3 lg:col-start-10">
          Six results from production systems I designed or shipped. Each one comes from a role below and from my
          resume.
        </p>
      </div>

      <div data-reveal className="mt-16 lg:mt-20">
        {/* Mobile (<640px): stack value above description instead of squeezing two table columns on 375px phones. */}
        <dl className="divide-y divide-border bg-surface sm:hidden">
          {features.map((f) => (
            <div key={f.note} className="px-5 py-5">
              <dt className="num text-step-3 leading-none font-bold tracking-[-0.03em]">{f.value}</dt>
              <dd className="mt-2.5 text-step-1 leading-snug">
                <ProofNote note={f.note} href={f.href} cta={f.cta} />
              </dd>
            </div>
          ))}
        </dl>

        <table className="hidden w-full border-collapse bg-surface text-left sm:table">
          <caption className="sr-only">Features: measured results</caption>
          <tbody>
            {features.map((f) => (
              <tr key={f.note} className="border-b border-border last:border-0" /* real table rows, taste-skill-ignore */>
                <td className="num px-5 py-5 align-baseline text-step-3 leading-none font-bold tracking-[-0.03em]">{f.value}</td>
                <th scope="row" className="px-5 py-5 align-baseline text-step-1 font-normal sm:text-step-2 sm:leading-tight">
                  <ProofNote note={f.note} href={f.href} cta={f.cta} />
                </th>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
