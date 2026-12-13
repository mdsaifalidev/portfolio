// The datasheet's features: measured results from production systems, each traceable to a role below.
const features = [
  { value: "-30%", note: "internal search time across 5+ organizations, 100+ employees and 10,000+ documents (multi-tenant RAG)" },
  { value: "-40%", note: "API integration time with a read-only MCP server on PyPI and npm (500+ downloads, 20+ developers)" },
  { value: "-20%", note: "p95 REST API latency in production, from database indexes and query rewrites" },
  { value: "5,000+", note: "API requests/day at 99.9% uptime across 6+ RabbitMQ microservices on Kubernetes (AWS)" },
  { value: "60%", note: "faster deployments with GitHub Actions CI/CD, raising test coverage to 80%+" },
  { value: "~40%", note: "faster page loads via PostgreSQL tuning, Redis caching and TanStack Query (plus 1,000+ Stripe orders)" },
];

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
        <table className="w-full border-collapse bg-surface text-left">
          <caption className="sr-only">Features: measured results</caption>
          <tbody>
            {features.map((f) => (
              <tr key={f.note} className="border-b border-border last:border-0" /* real table rows, taste-skill-ignore */>
                <td className="num px-5 py-5 align-baseline text-step-3 leading-none font-bold tracking-[-0.03em]">{f.value}</td>
                <th scope="row" className="px-5 py-5 align-baseline text-step-1 font-normal sm:text-step-2 sm:leading-tight">
                  {f.note}
                </th>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
