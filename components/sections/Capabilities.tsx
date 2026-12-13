import { capabilities, type Evidence } from "@/content/profile";
import { isVisible } from "@/lib/content";

function EvidenceList({ evidence }: { evidence: Evidence[] }) {
  return (
    <ul className="space-y-1.5">
      {evidence.filter(isVisible).map((e) => (
        <li key={e.text}>
          {e.href ? (
            <a
              href={e.href}
              {...(e.href.startsWith("http") && { target: "_blank", rel: "noreferrer noopener" })}
              className="link"
            >
              {e.text}
            </a>
          ) : (
            e.text
          )}
          {e.draft && <span className="ml-2 text-step-0 font-semibold text-warn">Draft</span>}
        </li>
      ))}
    </ul>
  );
}

/**
 * Characteristics, as a datasheet sets them: a real table on wider screens, and a plain list on
 * phones so semantic table roles stay intact.
 */
export function Capabilities() {
  return (
    <section id="capabilities" aria-labelledby="capabilities-heading" className="mx-auto max-w-[90rem] scroll-mt-4 px-5 pt-28 pb-28 sm:px-8 lg:px-12 lg:pt-40 lg:pb-36">
      <div data-reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2 id="capabilities-heading" className="condensed part-title lg:col-span-6">
          Characteristics
        </h2>
        <p className="max-w-[44ch] lg:col-span-5 lg:col-start-8">
          Ten domains, and for each one what I actually shipped in it. Follow a line to the role, project or case
          study that proves it.
        </p>
      </div>

      <div className="mt-14">
        <ul className="divide-y divide-border md:hidden">
          {capabilities.map((c) => (
            <li key={c.domain} className="py-5 first:pt-0 last:pb-0">
              <h3 className="font-bold">{c.domain}</h3>
              <div className="mt-2.5">
                <EvidenceList evidence={c.evidence} />
              </div>
              <p className="mt-3 text-muted">{c.tools.join(", ")}</p>
            </li>
          ))}
        </ul>

        <table className="hidden w-full border-collapse text-left md:table">
          <thead>
            <tr className="bg-text text-bg">
              <th scope="col" className="w-[24%] px-4 py-3 font-bold">
                Domain
              </th>
              <th scope="col" className="px-4 py-3 font-bold">
                Shipped
              </th>
              <th scope="col" className="w-[30%] px-4 py-3 font-bold">
                Tools
              </th>
            </tr>
          </thead>
          <tbody>
            {capabilities.map((c) => (
              <tr key={c.domain} className="border-b border-border align-top" /* real table rows, taste-skill-ignore */>
                <th scope="row" className="px-4 py-5 font-normal">
                  <h3 className="font-bold">{c.domain}</h3>
                </th>
                <td className="px-4 py-5">
                  <EvidenceList evidence={c.evidence} />
                </td>
                <td className="px-4 py-5 text-muted">{c.tools.join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
