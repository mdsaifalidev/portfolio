// Schematic block diagrams of the two HashCash platforms, styled as datasheet figures
// (no product screenshots exist: product names and internal UIs are withheld).
// Uses --sheet, --sheet-tone and --page-* tokens so ink fields never remap them and both themes stay AA.

const sheet = "fill-[var(--sheet)]";
const box = "fill-[var(--sheet-tone)]";
const ink = "fill-[var(--page-ink)]";
const muted = "fill-[var(--page-muted)]";
const spot = "fill-[var(--page-accent)]";
const spotInk = "fill-[var(--page-accent-ink)]";
const rule = "stroke-[var(--page-muted)]";

function Node({
  x,
  y,
  w,
  h = 74,
  label,
  sub,
  sub2,
  strong,
  accentBar,
  inverted,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  label: string;
  sub?: string;
  sub2?: string;
  strong?: boolean;
  accentBar?: boolean;
  inverted?: boolean;
}) {
  const fill = strong ? spot : inverted ? ink : box;
  const titleCls = strong ? spotInk : inverted ? sheet : ink;
  const subCls = strong ? spotInk : inverted ? sheet : muted;
  const titleY = sub2 ? y + 25 : sub ? y + Math.round(h / 2) - 5 : y + Math.round(h / 2) + 5;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        className={fill}
        stroke={strong || inverted ? "none" : "var(--page-muted)"}
        strokeOpacity={0.38}
        strokeWidth={1}
      />
      {accentBar && !strong && <rect x={x} y={y} width={4} height={h} className={spot} />}
      <text x={x + (accentBar ? 16 : 14)} y={titleY} className={titleCls} fontSize="14.5" fontWeight="700">
        {label}
      </text>
      {sub && (
        <text
          x={x + (accentBar ? 16 : 14)}
          y={titleY + 18}
          className={subCls}
          fontSize="11.5"
          opacity={strong || inverted ? 0.9 : 1}
        >
          {sub}
        </text>
      )}
      {sub2 && (
        <text
          x={x + (accentBar ? 16 : 14)}
          y={titleY + 34}
          className={subCls}
          fontSize="11.5"
          opacity={strong || inverted ? 0.85 : 0.9}
        >
          {sub2}
        </text>
      )}
    </g>
  );
}

function Pin({ x, y, invert }: { x: number; y: number; invert?: boolean }) {
  return <rect x={x - 3} y={y - 3} width={6} height={6} className={invert ? sheet : ink} />;
}

function SchematicDefs({ prefix }: { prefix: string }) {
  return (
    <defs>
      <pattern id={`${prefix}-grid`} width="20" height="20" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r="1" className={muted} opacity="0.24" />
      </pattern>
      <marker
        id={`${prefix}-arrow`}
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M0,1 L9,5 L0,9 z" className={ink} />
      </marker>
      <marker
        id={`${prefix}-arrow-light`}
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M0,1 L9,5 L0,9 z" className={sheet} />
      </marker>
      <marker
        id={`${prefix}-arrow-accent-ink`}
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M0,1 L9,5 L0,9 z" className={spotInk} />
      </marker>
    </defs>
  );
}

export function RagDiagram() {
  return (
    <svg
      viewBox="0 0 800 500"
      role="img"
      aria-label="Schematic diagram of the multi-tenant RAG platform: tenants upload documents via presigned URLs to tenant-scoped S3 prefixes, a worker extracts, chunks and stores Amazon Bedrock Titan embeddings in isolated Pinecone namespaces, and a LangGraph and FastAPI orchestration layer uses Bedrock Nova Lite, PostgreSQL chat memory, prompt-injection guardrails, a human approval queue, audit logs and GlassFlow Rius tracing."
      className="h-auto w-full"
    >
      <defs>
        <pattern id="rag-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" className={muted} opacity="0.24" />
        </pattern>
        <marker id="rag-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L9,5 L0,9 z" className={ink} />
        </marker>
        <marker id="rag-arrow-light" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L9,5 L0,9 z" className={sheet} />
        </marker>
        <marker id="rag-arrow-accent" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L9,5 L0,9 z" className={spot} />
        </marker>
      </defs>
      <rect x={0} y={0} width={800} height={500} fill="url(#rag-grid)" />

      {/* Datasheet header strip */}
      <text x={16} y={26} className={muted} fontSize="11" fontWeight="700" letterSpacing="0.06em">
        MULTI-TENANT RAG PLATFORM
      </text>
      <text x={784} y={26} textAnchor="end" className={muted} fontSize="10.5" fontWeight="600" letterSpacing="0.04em">
        PYTHON · FASTAPI · LANGGRAPH · BEDROCK · PINECONE
      </text>
      <line x1={16} y1={36} x2={784} y2={36} className={rule} strokeOpacity={0.35} strokeWidth={1} />

      {/* Left column: Tenant Isolation */}
      <text x={16} y={58} className={muted} fontSize="10.5" fontWeight="700" letterSpacing="0.06em">
        TENANTS &amp; QUOTAS
      </text>
      {[
        { name: "Tenant A", prefix: "s3://.../tenant-a/", meta: "API key + quota", accent: true },
        { name: "Tenant B", prefix: "s3://.../tenant-b/", meta: "API key + quota" },
        { name: "Tenant C", prefix: "s3://.../tenant-c/", meta: "API key + quota" },
      ].map((t, i) => {
        const y = 70 + i * 96;
        const midY = y + 37;
        return (
          <g key={t.name}>
            <Node x={16} y={y} w={168} h={74} label={t.name} sub={t.prefix} sub2={t.meta} accentBar={t.accent} />
            <Pin x={184} y={midY} />
            <line x1={184} y1={midY} x2={208} y2={midY} stroke="var(--page-ink)" strokeWidth={1.5} />
          </g>
        );
      })}

      {/* Shared vertical bus connecting tenants to ingestion & query */}
      <line x1={208} y1={107} x2={208} y2={299} stroke="var(--page-ink)" strokeWidth={1.5} />
      <Pin x={208} y={107} />
      <Pin x={208} y={299} />
      <line x1={208} y1={107} x2={244} y2={107} stroke="var(--page-ink)" strokeWidth={1.5} markerEnd="url(#rag-arrow)" />
      <line x1={208} y1={276} x2={244} y2={276} stroke="var(--page-ink)" strokeWidth={1.5} markerEnd="url(#rag-arrow)" />
      <Pin x={208} y={276} />

      {/* Zone 1: Ingestion Pipeline */}
      <rect
        x={236}
        y={50}
        width={548}
        height={132}
        className={sheet}
        fillOpacity={0.9}
        stroke="var(--page-muted)"
        strokeOpacity={0.5}
        strokeDasharray="4 4"
        strokeWidth={1}
      />
      <text x={250} y={70} className={muted} fontSize="10.5" fontWeight="700" letterSpacing="0.06em">
        01 · ASYNC DOCUMENT INGESTION
      </text>

      <Node x={250} y={84} w={116} h={76} label="Presigned S3" sub="browser upload" />
      <line x1={366} y1={122} x2={382} y2={122} stroke="var(--page-ink)" strokeWidth={1.5} markerEnd="url(#rag-arrow)" />
      <Node x={386} y={84} w={114} h={76} label="Worker" sub="extract & chunk" />
      <line x1={500} y1={122} x2={516} y2={122} stroke="var(--page-ink)" strokeWidth={1.5} markerEnd="url(#rag-arrow)" />
      <Node x={520} y={84} w={114} h={76} label="Titan Embed" sub="Bedrock vectors" />
      <line x1={634} y1={122} x2={650} y2={122} stroke="var(--page-ink)" strokeWidth={1.5} markerEnd="url(#rag-arrow)" />
      <Node x={654} y={84} w={116} h={76} label="Pinecone" sub="ns: A · B · C" strong />

      {/* Retrieval wire from Pinecone down to LangGraph */}
      <path
        d="M 712 160 L 712 193 L 502 193 L 502 234"
        fill="none"
        stroke="var(--page-accent)"
        strokeWidth={1.5}
        strokeDasharray="4 3"
        markerEnd="url(#rag-arrow-accent)"
      />
      <rect x={548} y={183} width={116} height={18} className={sheet} />
      <text x={606} y={196} textAnchor="middle" fill="var(--page-accent)" fontSize="10.5" fontWeight="700">
        scoped top-K
      </text>

      {/* Zone 2: Query & Orchestration */}
      <rect x={236} y={206} width={548} height={240} className={ink} />
      <text x={250} y={226} className={sheet} fontSize="10.5" fontWeight="700" letterSpacing="0.06em" opacity={0.85}>
        02 · GUARDED QUERY &amp; ORCHESTRATION
      </text>

      {/* Top row inside dark/ink enclosure */}
      <g>
        <rect x={250} y={240} width={144} height={70} className={sheet} />
        <text x={264} y={268} className={ink} fontSize="14.5" fontWeight="700">
          Guardrails
        </text>
        <text x={264} y={287} className={muted} fontSize="11.5">
          prompt injection check
        </text>
      </g>
      <line x1={394} y1={275} x2={414} y2={275} stroke="var(--sheet)" strokeWidth={1.5} markerEnd="url(#rag-arrow-light)" />

      <g>
        <rect x={418} y={240} width={168} height={70} className={sheet} />
        <rect x={418} y={240} width={4} height={70} className={spot} />
        <text x={432} y={268} className={ink} fontSize="14.5" fontWeight="700">
          LangGraph + FastAPI
        </text>
        <text x={432} y={287} className={muted} fontSize="11.5">
          Bedrock Nova Lite
        </text>
      </g>
      <line x1={586} y1={275} x2={606} y2={275} stroke="var(--sheet)" strokeWidth={1.5} markerEnd="url(#rag-arrow-light)" />

      <g>
        <rect x={610} y={240} width={160} height={70} className={spot} />
        <text x={624} y={268} className={spotInk} fontSize="14.5" fontWeight="700">
          Scoped Answer
        </text>
        <text x={624} y={287} className={spotInk} fontSize="11.5" opacity={0.9}>
          grounded in tenant docs
        </text>
      </g>

      {/* Connectors from orchestration row to supporting subsystems */}
      <line x1={322} y1={342} x2={322} y2={310} stroke="var(--sheet)" strokeWidth={1.25} strokeDasharray="3 3" />
      <line x1={502} y1={310} x2={502} y2={342} stroke="var(--sheet)" strokeWidth={1.25} markerEnd="url(#rag-arrow-light)" />
      <line x1={690} y1={310} x2={690} y2={342} stroke="var(--sheet)" strokeWidth={1.25} strokeDasharray="3 3" />
      <line x1={322} y1={326} x2={690} y2={326} stroke="var(--sheet)" strokeWidth={1.25} strokeOpacity={0.65} />
      <Pin x={502} y={326} invert />

      {/* Bottom row inside dark/ink enclosure */}
      <g>
        <rect x={250} y={346} width={162} height={82} className={sheet} />
        <text x={264} y={376} className={ink} fontSize="14.5" fontWeight="700">
          PostgreSQL
        </text>
        <text x={264} y={395} className={muted} fontSize="11.5">
          chat memory &amp;
        </text>
        <text x={264} y={411} className={muted} fontSize="11.5">
          audit logs
        </text>
      </g>

      <g>
        <rect x={428} y={346} width={164} height={82} className={sheet} />
        <text x={442} y={376} className={ink} fontSize="14.5" fontWeight="700">
          Approval Queue
        </text>
        <text x={442} y={395} className={muted} fontSize="11.5">
          human review for
        </text>
        <text x={442} y={411} className={muted} fontSize="11.5">
          sensitive requests
        </text>
      </g>

      <g>
        <rect x={608} y={346} width={162} height={82} className={sheet} />
        <text x={622} y={376} className={ink} fontSize="14.5" fontWeight="700">
          GlassFlow Rius
        </text>
        <text x={622} y={395} className={muted} fontSize="11.5">
          end-to-end
        </text>
        <text x={622} y={411} className={muted} fontSize="11.5">
          run tracing
        </text>
      </g>

      {/* Bottom spec bar */}
      <line x1={16} y1={462} x2={784} y2={462} className={rule} strokeOpacity={0.35} strokeWidth={1} />
      <text x={16} y={482} className={muted} fontSize="10.5" fontWeight="600" letterSpacing="0.04em">
        ISOLATION: TENANT S3 PREFIXES · PINECONE NAMESPACES · PER-TENANT AUTH &amp; USAGE LIMITS
      </text>
    </svg>
  );
}

export function McpDiagram() {
  return (
    <svg
      viewBox="0 0 800 500"
      role="img"
      aria-label="Schematic diagram of the read-only MCP knowledge server: AI coding clients (Claude Code, Cursor, Codex and Gemini) query a read-only MCP server that routes intent, resolves auth and request schemas from one normalised API model, and emits white-label integration code; the shared model ships as Python on PyPI (FastMCP) and TypeScript on npm."
      className="h-auto w-full"
    >
      <SchematicDefs prefix="mcp" />
      <rect x={0} y={0} width={800} height={500} fill="url(#mcp-grid)" />

      {/* Datasheet header strip */}
      <text x={16} y={26} className={muted} fontSize="11" fontWeight="700" letterSpacing="0.06em">
        MCP KNOWLEDGE SERVER
      </text>
      <text x={784} y={26} textAnchor="end" className={muted} fontSize="10.5" fontWeight="600" letterSpacing="0.04em">
        READ-ONLY BOUNDARY · PYPI (FASTMCP) &amp; NPM (MCP SDK)
      </text>
      <line x1={16} y1={36} x2={784} y2={36} className={rule} strokeOpacity={0.35} strokeWidth={1} />

      {/* Left column: MCP Clients */}
      <text x={16} y={58} className={muted} fontSize="10.5" fontWeight="700" letterSpacing="0.06em">
        AI CODING CLIENTS
      </text>
      {[
        { name: "Claude Code", sub: "MCP client · stdio / HTTP", accent: true },
        { name: "Cursor", sub: "MCP client · IDE agent" },
        { name: "Codex / Gemini", sub: "MCP client · assistant" },
      ].map((c, i) => {
        const y = 74 + i * 102;
        const midY = y + 37;
        return (
          <g key={c.name}>
            <Node x={16} y={y} w={180} h={74} label={c.name} sub={c.sub} accentBar={c.accent} />
            <Pin x={196} y={midY} />
            <line x1={196} y1={midY} x2={220} y2={midY} stroke="var(--page-ink)" strokeWidth={1.5} />
          </g>
        );
      })}

      {/* Bus to MCP server */}
      <line x1={220} y1={111} x2={220} y2={315} stroke="var(--page-ink)" strokeWidth={1.5} />
      <Pin x={220} y={111} />
      <Pin x={220} y={315} />
      <Pin x={220} y={213} />
      <line x1={220} y1={213} x2={248} y2={213} stroke="var(--page-ink)" strokeWidth={1.5} markerEnd="url(#mcp-arrow)" />

      {/* Center column: Read-Only MCP Server */}
      <rect
        x={252}
        y={50}
        width={278}
        height={396}
        className={spot}
      />
      <text x={270} y={80} className={spotInk} fontSize="19" fontWeight="800">
        MCP Server
      </text>
      <text x={270} y={100} className={spotInk} fontSize="10.5" fontWeight="700" letterSpacing="0.05em" opacity={0.9}>
        READ-ONLY DOCUMENTATION BOUNDARY
      </text>

      {[
        { title: "1. Route intent", sub: "scope query to product area" },
        { title: "2. Find operation", sub: "resolved auth + request schema" },
        { title: "3. Emit working code", sub: "white-label BASE_URL + payload" },
      ].map((step, i) => {
        const y = 118 + i * 88;
        return (
          <g key={step.title}>
            <rect x={270} y={y} width={242} height={66} className={sheet} />
            <text x={286} y={y + 28} className={ink} fontSize="14.5" fontWeight="700">
              {step.title}
            </text>
            <text x={286} y={y + 47} className={muted} fontSize="11.5">
              {step.sub}
            </text>
            {i < 2 && (
              <line
                x1={391}
                y1={y + 66}
                x2={391}
                y2={y + 84}
                stroke="var(--page-accent-ink)"
                strokeWidth={1.5}
                markerEnd="url(#mcp-arrow-accent-ink)"
              />
            )}
          </g>
        );
      })}

      {/* Security boundary footer inside MCP Server */}
      <rect x={270} y={382} width={242} height={48} className={ink} />
      <text x={284} y={403} className={sheet} fontSize="12" fontWeight="700">
        No live calls · No funds · No balances
      </text>
      <text x={284} y={420} className={sheet} fontSize="11" opacity={0.85}>
        Safe to put in front of AI agents
      </text>

      {/* Right column: Normalisation pipeline, shared model & published packages */}
      <text x={562} y={58} className={muted} fontSize="10.5" fontWeight="700" letterSpacing="0.06em">
        MODEL &amp; PACKAGES
      </text>

      <Node
        x={562}
        y={70}
        w={222}
        h={82}
        label="Normalisation Pipeline"
        sub="large API surface -> merge"
        sub2="duplicates, auth & schemas"
      />
      <line x1={673} y1={152} x2={673} y2={176} stroke="var(--page-ink)" strokeWidth={1.5} markerEnd="url(#mcp-arrow)" />

      <Node
        x={562}
        y={180}
        w={222}
        h={84}
        label="Shared API Model"
        sub="single source of truth"
        sub2="regression test suite"
        inverted
      />

      {/* Bidirectional lookup link between Shared Model and MCP Server */}
      <line
        x1={562}
        y1={222}
        x2={534}
        y2={222}
        stroke="var(--page-ink)"
        strokeWidth={1.5}
        markerEnd="url(#mcp-arrow)"
      />
      <Pin x={562} y={222} />

      {/* Split from Shared Model to parallel PyPI & npm packages */}
      <line x1={576} y1={264} x2={576} y2={411} stroke="var(--page-ink)" strokeWidth={1.5} />
      <Pin x={576} y={264} />
      <Pin x={576} y={332} />
      <line x1={576} y1={332} x2={590} y2={332} stroke="var(--page-ink)" strokeWidth={1.5} markerEnd="url(#mcp-arrow)" />
      <line x1={576} y1={411} x2={590} y2={411} stroke="var(--page-ink)" strokeWidth={1.5} markerEnd="url(#mcp-arrow)" />

      <Node
        x={594}
        y={298}
        w={190}
        h={68}
        label="Python · PyPI"
        sub="built with FastMCP"
        accentBar
      />
      <Node
        x={594}
        y={376}
        w={190}
        h={70}
        label="TypeScript · npm"
        sub="@modelcontextprotocol/sdk"
        accentBar
      />

      {/* Bottom spec bar */}
      <line x1={16} y1={462} x2={784} y2={462} className={rule} strokeOpacity={0.35} strokeWidth={1} />
      <text x={16} y={482} className={muted} fontSize="10.5" fontWeight="600" letterSpacing="0.04em">
        OUTPUT: WHITE-LABEL INTEGRATION CODE (DEVELOPER BASE_URL, RESOLVED AUTH &amp; EXACT PAYLOADS)
      </text>
    </svg>
  );
}
