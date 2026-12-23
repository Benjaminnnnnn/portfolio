import type { ReactNode } from "react";
import type { DiagramKind } from "@/data/project-visuals";
import { diagramZh } from "@/data/projects-zh-TW";
import { L } from "./site/LocaleProvider";
import { Callout, Flow, Node, Pill, Zone } from "./diagrams/primitives";

type Translate = (text: string) => string;

function renderSvg(kind: DiagramKind, slug: string, t: Translate): { w: number; h: number; alt: string; body: ReactNode } {
  switch (kind) {
    case "splat-blocks":
      return {
        w: 460,
        h: 356,
        alt: t("Comparison between training a city block as one run (25.14 dB, 7.7 GB, 32 min) versus four 20%-overlapping blocks merged by core (25.24 dB, 6.4 GB, 2 h)."),
        body: (
          <>
            <Zone x={14} y={14} w={206} h={198} label={t("Single block (1×1)")} tone="neutral" />
            <rect className="td-tile td-tile-single" x={65} y={56} width={104} height={104} rx={4} />
            <text className="td-mono-muted" x={117} y={184} textAnchor="middle">{t("Full scene in 1 run")}</text>

            <Zone x={240} y={14} w={206} h={198} label={t("Partitioned (2×2 · 20% overlap)")} tone="blue" />
            <g transform="translate(291 56)">
              <rect className="td-tile td-tile-part" x={0} y={0} width={60} height={60} rx={3} />
              <rect className="td-tile td-tile-part" x={44} y={0} width={60} height={60} rx={3} />
              <rect className="td-tile td-tile-part" x={0} y={44} width={60} height={60} rx={3} />
              <rect className="td-tile td-tile-part" x={44} y={44} width={60} height={60} rx={3} />
              <rect className="td-tile-core" x={52} y={0} width={0} height={104} />
              <line className="td-core-cut" x1={52} y1={0} x2={52} y2={104} />
              <line className="td-core-cut" x1={0} y1={52} x2={104} y2={52} />
            </g>
            <text className="td-mono-muted" x={343} y={184} textAnchor="middle">{t("Keep each core · merge")}</text>

            <Flow p={[[117, 212], [117, 246]]} tone="muted" label={t("1 run")} labelAt={[126, 232]} labelAnchor="start" />
            <Flow p={[[343, 212], [343, 246]]} tone="primary" label={t("4 runs + merge")} labelAt={[352, 232]} labelAnchor="start" />

            <Node x={14} y={248} w={206} h={58} icon="cpu" title={t("25.14 dB")} sub={t("7.7 GB (45%) · 32 min")} />
            <Node x={240} y={248} w={206} h={58} icon="check" title={t("25.24 dB")} sub={t("6.4 GB (37%) · 2 h")} tone="success" />

            <text className="td-footnote" x={230} y={334} textAnchor="middle">
              {t("Overlap is trained twice and stored once (each block keeps its core).")}
            </text>
          </>
        ),
      };

    case "film-score": {
      const runs = [["First version", 7, "7 right", "23 wrong, all flagged"], ["Follows colour, times floor hits", 16, "16 right", "14 wrong, all flagged"]] as const;
      const unit = 712 / 30;
      return {
        w: 760,
        h: 262,
        alt: t("Stacked bars of 30 readings on real clips. First version: 7 right, 23 wrong and all flagged. With colour following and floor-hit timing: 16 right, 14 wrong and all flagged."),
        body: (
          <>
            <text className="td-chart-sub" x={24} y={30}>{t("30 readings: three clicks on each of ten real clips")}</text>
            {runs.map(([name, right, good, bad], i) => (
              <g key={name} transform={`translate(24 ${50 + i * 92})`}>
                <text className="td-row-title" y={14}>{t(name)}</text>
                <rect className="td-bar-pass" y={24} width={right * unit - 2} height={22} rx={3} />
                <rect className="td-bar-muted" x={right * unit} y={24} width={(30 - right) * unit} height={22} rx={3} />
                <text className="td-bar-val" y={63}>{t(good)}</text>
                <text className="td-bar-label" x={right * unit} y={63}>{t(bad)}</text>
              </g>
            ))}
            <text className="td-footnote" x={24} y={246}>{t("The reader was tuned on these clips, so new footage may score lower.")}</text>
          </>
        ),
      };
    }

    case "motion-architecture":
      return {
        w: 760,
        h: 406,
        alt: t("On-premise workstation architecture on 127.0.0.1 with React + Three.js UI and CLI calling application services and a central DDD domain core, with MVNX, SQLite/Parquet, and report adapters pointing inward."),
        body: (
          <>
            <Zone x={14} y={12} w={732} h={382} label={t("On-premise workstation · 127.0.0.1 · Zero external network")} tone="neutral" />

            <Node x={36} y={44} w={320} h={54} icon="browser" title={t("Browser workspace")} sub={t("React + Three.js 3D anatomy & charts")} />
            <Node x={404} y={44} w={320} h={54} icon="terminal" title={t("CLI exporter")} sub={t("msa export · 19 pinned MVN flags")} />

            <Flow p={[[196, 98], [196, 126]]} tone="primary" />
            <Flow p={[[564, 98], [564, 126]]} tone="primary" />

            <Node x={120} y={126} w={520} h={50} icon="layers" title={t("Application services")} sub={t("Import · Segment · Measure · Compare · Export report")} />
            <Flow p={[[380, 176], [380, 198]]} tone="primary" />

            <Zone x={120} y={198} w={520} h={66} label={t("DDD Domain Core (single bounded context)")} tone="green" />
            <text className="td-core-list" x={380} y={244} textAnchor="middle">
              {t("Trial · Protocol · Task · AnalysisRun · Comparison · 7 Fair Checks")}
            </text>

            <Flow p={[[144, 298], [144, 266]]} tone="success" label={t("inward")} labelAt={[154, 286]} labelAnchor="start" />
            <Flow p={[[380, 298], [380, 266]]} tone="success" label={t("inward")} labelAt={[390, 286]} labelAnchor="start" />
            <Flow p={[[616, 298], [616, 266]]} tone="success" label={t("inward")} labelAt={[626, 286]} labelAnchor="start" />

            <Node x={36} y={300} w={216} h={54} icon="file" title={t("adapters/xsens")} sub={t("Sole MVNX file reader")} />
            <Node x={272} y={300} w={216} h={54} icon="database" title={t("Local storage")} sub={t("SQLite results · Parquet motion")} />
            <Node x={508} y={300} w={216} h={54} icon="code" title={t("Offline reports")} sub={t("HTML · CSV · JSON · ZIP")} />

            <text className="td-footnote" x={380} y={379} textAnchor="middle">
              {t("Dependencies point inward. test_boundaries.py fails CI if any layer reaches outward.")}
            </text>
          </>
        ),
      };

    case "pair-checks": {
      const checks = [
        ["01", "Distinct recordings", "Two separate capture files", "Copy with a new label"],
        ["02", "Same subject", "Compare each person to themselves", "Body differences"],
        ["03", "Same protocol", "Both followed one exercise sequence", "Mismatched routines"],
        ["04", "Clean timing data", "No gaps or corrupt timestamps", "Broken recordings"],
        ["05", "Different PPE", "Gear is the one variable that changed", "Gear vs. itself"],
        ["06", "Cuts confirmed", "Operator verified every task boundary", "Unchecked auto cuts"],
        ["07", "Matching exercises", "Deep squat paired against deep squat", "Squat vs. lunge"],
      ];
      return {
        w: 760,
        h: 432,
        alt: t("Seven comparison fairness checks run before pairing two MotionSense trials: distinct recordings, same subject, same protocol, clean timing data, different PPE, confirmed cuts, and matching exercises."),
        body: (
          <>
            <Zone x={14} y={12} w={732} h={408} label={t("Fairness validation gate · All 7 checks run before comparison")} tone="neutral" />
            <text className="td-col-head" x={70} y={48}>{t("CHECK")}</text>
            <text className="td-col-head" x={264} y={48}>{t("INVARIANT")}</text>
            <text className="td-col-head" x={534} y={48}>{t("STOPS")}</text>
            {checks.map(([num, name, inv, stops], i) => {
              const y = 58 + i * 46;
              return (
                <g key={num} transform={`translate(28 ${y})`}>
                  <rect className="td-row-card" width={704} height={38} rx={6} />
                  <rect className="td-step-badge" x={10} y={9} width={26} height={20} rx={4} />
                  <text className="td-step-num" x={23} y={22.5} textAnchor="middle">{num}</text>
                  <text className="td-row-title" x={46} y={23}>{t(name)}</text>
                  <text className="td-row-sub" x={236} y={23}>{t(inv)}</text>
                  <Pill x={502} y={9} w={190} text={t(stops)} tone="danger" />
                </g>
              );
            })}
            <text className="td-footnote" x={380} y={402} textAnchor="middle">
              {t("Every failing check is listed at once. Descriptive deltas only; no overall PPE score.")}
            </text>
          </>
        ),
      };
    }

    case "refund-gate": {
      const gates = [
        ["01", "Signed in", "Server JWT session only", "401 · anon"],
        ["02", "Confirmed", "userConfirmed: true in turn", "Speculative"],
        ["03", "Valid input", "Zod schema before DB", "Malformed"],
        ["04", "Owner", "order.userId === session", "Other user"],
        ["05", "Not refunded", "Status is paid/confirmed", "Double pay"],
        ["06", "Event open", "event.endsAt > now (closed)", "Past event"],
        ["07", "Under ceiling", "Amount ≤ $10,000 limit", "Human review"],
      ];
      return {
        w: 460,
        h: 486,
        alt: t("Seven deterministic server-side checks guarding Scotty's refund_ticket tool in order: signed-in JWT, user confirmation, Zod schema, order ownership, not already refunded, event not ended, and under $10,000 ceiling."),
        body: (
          <>
            <Node
              x={16}
              y={14}
              w={428}
              h={44}
              icon="spark"
              title={t("Untrusted LLM proposal")}
              sub={t("refund_ticket(ticket_id, reason, userConfirmed)")}
              tone="amber"
              dashed
            />
            <Flow p={[[230, 58], [230, 78]]} tone="primary" />

            <Zone x={16} y={80} w={428} h={392} label={t("Deterministic server gate · Identity from JWT only")} tone="blue" />
            {gates.map(([num, name, detail, stop], i) => {
              const y = 110 + i * 44;
              return (
                <g key={num} transform={`translate(28 ${y})`}>
                  <rect className="td-row-card" width={404} height={36} rx={6} />
                  <rect className="td-step-badge" x={8} y={8} width={24} height={20} rx={4} />
                  <text className="td-step-num" x={20} y={21.5} textAnchor="middle">{num}</text>
                  <text className="td-row-title-sm" x={40} y={16.5}>{t(name)}</text>
                  <text className="td-row-sub-sm" x={40} y={29.5}>{t(detail)}</text>
                  <Pill x={282} y={8} w={114} text={t(stop)} tone="danger" />
                </g>
              );
            })}
            <g transform="translate(28 424)">
              <rect className="td-pass-banner" width={404} height={34} rx={6} />
              <text className="td-pass-banner-text" x={202} y={21} textAnchor="middle">
                {t("All 7 pass → Write refund_pending transaction")}
              </text>
            </g>
          </>
        ),
      };
    }

    case "refund-recovery":
      return {
        w: 800,
        h: 344,
        alt: t("Refund write-ahead state machine: order transitions to refund_pending in a guarded transaction before calling TartanPay with an idempotency key; on failure or timeout, a 5-minute sweep reconciles orders stuck over 10 minutes."),
        body: (
          <>
            <Zone x={14} y={14} w={772} h={120} label={t("Synchronous refund path")} tone="neutral" />
            <Node x={26} y={52} w={132} h={58} icon="card" title={t("Order: paid")} sub={t("Eligible order")} />
            <Flow p={[[158, 81], [202, 81]]} tone="primary" label={t("tx")} labelAt={[180, 72]} />

            <Node x={204} y={52} w={156} h={58} icon="lock" title={t("refund_pending")} sub={t("Write-ahead row")} tone="primary" />
            <Flow p={[[360, 81], [434, 81]]} tone="primary" label={t("idemp. key")} labelAt={[397, 72]} />

            <Node x={436} y={52} w={150} h={58} icon="globe" title={t("TartanPay API")} sub={t("POST /v1/refunds")} />
            <Flow p={[[586, 81], [634, 81]]} tone="success" label={t("200 OK")} labelAt={[610, 72]} />

            <Node x={636} y={52} w={136} h={58} icon="check" title={t("refunded")} sub={t("Cancel + email")} tone="success" />

            <Zone x={180} y={168} w={606} h={162} label={t("Failure recovery · Reconciliation sweep every 5 min")} tone="amber" dashed />
            <Flow p={[[511, 110], [511, 150], [156, 150], [156, 232], [196, 232]]} tone="danger" dashed label={t("timeout / 5xx")} labelAt={[340, 143]} />

            <Node x={198} y={204} w={168} h={56} icon="clock" title={t("Stuck > 10 min")} sub={t("Still refund_pending")} tone="amber" />
            <Flow p={[[366, 232], [404, 232]]} tone="muted" />

            <Node x={406} y={204} w={168} h={56} icon="server" title={t("Query provider")} sub={t("By idempotency key")} />
            <Flow p={[[574, 232], [612, 232]]} tone="success" />

            <Node x={614} y={204} w={156} h={56} icon="shield" title={t("Commit / undo")} sub={t("Guarded SQL")} tone="success" />

            <text className="td-footnote" x={483} y={308} textAnchor="middle">
              {t("Never retries silently. Orders converge to refunded or paid deterministically.")}
            </text>
          </>
        ),
      };

    case "model3d":
      return {
        w: 760,
        h: 294,
        alt: t("Companion iOS 3D pipeline: iPhone sends a photo to the Hono API, submits to Meshy 6 via Wavespeed, polls prediction status, downloads GLB, converts once to USDZ via gltf_to_usdz.py, caches it, and renders in GLTFKit2."),
        body: (
          <>
            <Zone x={188} y={18} w={374} h={258} label={t("Companion API (Hono · Zod · OpenAPI)")} tone="blue" />

            <Node x={14} y={56} w={146} h={54} icon="browser" title={t("iOS App")} sub={t("SwiftUI · Camera")} />
            <Flow p={[[160, 83], [202, 83]]} tone="primary" />

            <Node x={204} y={56} w={156} h={54} icon="server" title={t("Submit photo")} sub={t("Returns predictionId")} />
            <Flow p={[[272, 110], [272, 150]]} tone="primary" />
            <Flow p={[[294, 150], [294, 110]]} tone="muted" dashed label={t("poll")} labelAt={[314, 134]} />

            <Node x={204} y={152} w={156} h={54} icon="cube" title={t("Meshy 6")} sub={t("Via Wavespeed")} tone="primary" />
            <Flow p={[[360, 179], [396, 179]]} tone="primary" label={t("GLB")} labelAt={[378, 170]} />

            <Node x={398} y={152} w={148} h={54} icon="code" title={t("Convert once")} sub={t("gltf_to_usdz.py")} />
            <Flow p={[[472, 152], [472, 112]]} tone="success" />

            <Node x={398} y={56} w={148} h={54} icon="database" title={t("USDZ cache")} sub={t("Reuse on repeat")} tone="success" />
            <Flow p={[[546, 83], [590, 83]]} tone="success" />

            <text className="td-footnote" x={375} y={252} textAnchor="middle">
              {t("Identity on (provider, providerSubject) · UUIDv7 cursor IDs")}
            </text>

            <Node x={592} y={56} w={154} h={54} icon="cube" title={t("iOS Display")} sub={t("GLTFKit2 · Widgets")} tone="success" />
          </>
        ),
      };

    case "rules":
      return {
        w: 800,
        h: 300,
        alt: t("Splendor server-authoritative command gate: player actions enter Express/Socket.IO, pass through a GameCommand validating turn, legality, and affordability, then either mutate the Game aggregate and broadcast a DTO or reject without changing state."),
        body: (
          <>
            <Node x={16} y={118} w={170} h={60} icon="user" title={t("Player action")} sub={t("Tokens · Reserve · Buy")} />
            <Flow p={[[186, 148], [228, 148]]} tone="primary" label={t("Socket")} labelAt={[207, 139]} />

            <Zone x={230} y={20} w={302} h={260} label={t("Domain Command Gate (Server)")} tone="blue" />
            <Node x={246} y={54} w={270} h={52} icon="shield" title={t("GameCommand")} sub={t("Isolated from HTTP & Socket.IO")} tone="primary" />

            <Pill x={246} y={128} w={84} text={t("Turn OK?")} tone="neutral" />
            <Pill x={339} y={128} w={84} text={t("Legal?")} tone="neutral" />
            <Pill x={432} y={128} w={84} text={t("Can pay?")} tone="neutral" />

            <Callout
              x={246}
              y={174}
              w={270}
              tone="neutral"
              lines={[t("5 test layers: Vitest · Supertest"), t("Playwright · fast-check · Stryker")]}
            />

            <Flow p={[[532, 108], [562, 108], [562, 82], [590, 82]]} tone="success" label={t("valid")} labelAt={[562, 72]} />
            <Flow p={[[532, 188], [562, 188], [562, 214], [590, 214]]} tone="danger" dashed label={t("invalid")} labelAt={[562, 232]} />

            <Node x={592} y={52} w={192} h={60} icon="check" title={t("Apply & share")} sub={t("Mutate Game · Broadcast")} tone="success" />
            <Node x={592} y={184} w={192} h={60} icon="x" title={t("Keep state")} sub={t("Reject invalid move")} tone="danger" dashed />
          </>
        ),
      };

    case "frames":
      return {
        w: 800,
        h: 304,
        alt: t("AlgoExplorer shared state architecture: pure generators emit a typed Frame stream driving both the interactive canvas/pseudocode view and the context-aware Gemini/OpenAI tutor."),
        body: (
          <>
            <Node x={14} y={120} w={178} h={60} icon="code" title={t("Pure generators")} sub={t("19 algorithms · 6 shapes")} />
            <Flow p={[[192, 150], [224, 150]]} tone="primary" />

            <Zone x={226} y={20} w={252} h={264} label={t("Typed Frame Stream")} tone="blue" />
            {[0, 1, 2].map((idx) => {
              const gx = 244 + idx * 76;
              const active = idx === 1;
              return (
                <g key={idx} transform={`translate(${gx} 54)`}>
                  <rect className={active ? "td-frame-card td-frame-active" : "td-frame-card"} width={66} height={74} rx={5} />
                  {Array.from({ length: 12 }, (_, cell) => {
                    const cx = 8 + (cell % 4) * 13;
                    const cy = 9 + Math.floor(cell / 4) * 13;
                    const visited = cell < 3 + idx * 3;
                    return (
                      <rect
                        key={cell}
                        className={visited ? "td-cell-hit" : "td-cell"}
                        x={cx}
                        y={cy}
                        width={10}
                        height={10}
                        rx={2}
                      />
                    );
                  })}
                  <text className="td-frame-lbl" x={33} y={65} textAnchor="middle">
                    {t("Frame")} {idx + 1}
                  </text>
                </g>
              );
            })}

            <Flow p={[[352, 128], [352, 162]]} tone="primary" />
            <Node x={244} y={164} w={216} h={54} icon="layers" title={t("Active Frame")} sub={t("State · Frontier · Code line")} tone="primary" />
            <text className="td-footnote" x={352} y={258} textAnchor="middle">
              {t("Single discriminated union")}
            </text>

            <Flow p={[[478, 114], [508, 114], [508, 82], [538, 82]]} tone="primary" label={t("render")} labelAt={[508, 72]} />
            <Flow p={[[478, 192], [508, 192], [508, 214], [538, 214]]} tone="success" label={t("context")} labelAt={[508, 232]} />

            <Node x={540} y={52} w={246} h={60} icon="grid" title={t("Canvas + Pseudocode")} sub={t("Pause · Step · Replay")} />
            <Node x={540} y={184} w={246} h={60} icon="spark" title={t("AI Tutor (Gemini / OpenAI)")} sub={t("Active frame + learner question")} tone="success" />
          </>
        ),
      };

    case "buffer":
      return {
        w: 500,
        h: 360,
        alt: t("SimpleDB BufferPool architecture: Query operator calls getPage, LockerManager checks locks and deadlocks via BFS, BufferPool caches 4 KiB pages in a ConcurrentHashMap, returning on hit or evicting and reading from HeapFile on miss."),
        body: (
          <>
            <Node x={16} y={16} w={206} h={50} icon="code" title={t("Query operator")} sub={t("getPage(tid, pid, perm)")} />
            <Flow p={[[222, 41], [276, 41]]} tone="primary" />
            <Node x={278} y={16} w={206} h={50} icon="lock" title={t("LockerManager")} sub={t("RWLock · BFS deadlock")} tone="primary" />

            <Flow p={[[381, 66], [381, 96]]} tone="primary" />

            <Zone x={16} y={98} w={468} h={138} label={t("BufferPool Cache · 4 KiB / page (ConcurrentHashMap)")} tone="green" />
            {["P01", "P02", "P03", "Free"].map((slot, i) => {
              const sx = 32 + i * 112;
              const empty = i === 3;
              return (
                <g key={slot} transform={`translate(${sx} 134)`}>
                  <rect className={empty ? "td-slot td-slot-empty" : "td-slot"} width={98} height={84} rx={5} />
                  <text className="td-slot-id" x={10} y={20}>{t(slot)}</text>
                  {!empty && (
                    <>
                      <rect className="td-slot-bar" x={10} y={32} width={78} height={6} rx={2} />
                      <rect className="td-slot-bar" x={10} y={46} width={60} height={6} rx={2} />
                      <rect className="td-slot-bar" x={10} y={60} width={70} height={6} rx={2} />
                    </>
                  )}
                </g>
              );
            })}

            <Flow p={[[128, 236], [128, 276]]} tone="success" label={t("hit")} labelAt={[142, 260]} labelAnchor="start" />
            <Flow p={[[372, 236], [372, 276]]} tone="muted" dashed label={t("miss · evict")} labelAt={[384, 260]} labelAnchor="start" />

            <Node x={16} y={278} w={216} h={56} icon="check" title={t("Return cached page")} sub={t("Zero disk I/O")} tone="success" />
            <Node x={268} y={278} w={216} h={56} icon="database" title={t("HeapFile (disk)")} sub={t("Read 4 KiB page")} tone="amber" />
          </>
        ),
      };

    case "transactions":
      return {
        w: 440,
        h: 360,
        alt: t("SimpleDB transaction completion paths: a transaction holding RWLocks either commits (flushing dirty pages to disk) or aborts on deadlock (reloading clean pages from disk), then releases all locks."),
        body: (
          <>
            <Node x={40} y={18} w={360} h={54} icon="lock" title={t("Transaction holds page locks")} sub={t("Uncommitted edits buffered in memory")} tone="primary" />

            <Flow p={[[160, 72], [160, 98], [112, 98], [112, 128]]} tone="success" label={t("commit")} labelAt={[112, 92]} />
            <Flow p={[[280, 72], [280, 98], [328, 98], [328, 128]]} tone="danger" dashed label={t("abort")} labelAt={[328, 92]} />

            <Node x={16} y={130} w={194} h={58} icon="database" title={t("Flush dirty pages")} sub={t("Write changes to disk")} tone="success" />
            <Node x={230} y={130} w={194} h={58} icon="x" title={t("Restore pages")} sub={t("Reload disk version")} tone="danger" dashed />

            <Flow p={[[112, 188], [112, 214], [185, 214], [185, 240]]} tone="muted" />
            <Flow p={[[328, 188], [328, 214], [255, 214], [255, 240]]} tone="muted" />

            <Node x={40} y={242} w={360} h={52} icon="shield" title={t("unlockAll(tid)")} sub={t("Release every page lock held")} />

            <text className="td-footnote" x={220} y={330} textAnchor="middle">
              {t("LockerManager runs BFS on depGraph to abort deadlocks early.")}
            </text>
          </>
        ),
      };

    case "operators":
      if (slug === "xv6") {
        return {
          w: 800,
          h: 280,
          alt: t("xv6 kernel resource hierarchy: struct proc owns virtual memory (Sv39 page table), open file descriptors, and saved CPU registers in QEMU."),
          body: (
            <>
              <Zone x={16} y={14} w={768} h={252} label={t("xv6 Kernel Process Model (struct proc · RISC-V QEMU)")} tone="green" />
              <Node x={275} y={48} w={250} h={54} icon="cpu" title={t("Process (proc.c)")} sub={t("Execution state · PID · Kernel stack")} tone="primary" />

              <Flow p={[[400, 102], [400, 128], [148, 128], [148, 158]]} tone="primary" />
              <Flow p={[[400, 102], [400, 158]]} tone="primary" />
              <Flow p={[[400, 102], [400, 128], [652, 128], [652, 158]]} tone="primary" />

              <Node x={38} y={160} w={220} h={58} icon="layers" title={t("Virtual Memory")} sub={t("Sv39 page table · buddy.c")} />
              <Node x={290} y={160} w={220} h={58} icon="file" title={t("Open Files")} sub={t("ofile[] descriptors · pipes")} />
              <Node x={542} y={160} w={220} h={58} icon="terminal" title={t("CPU Context")} sub={t("trapframe · swtch.S registers")} />

              <text className="td-footnote" x={400} y={248} textAnchor="middle">
                {t("Teaching kernel resource structure studied through QEMU and GDB.")}
              </text>
            </>
          ),
        };
      }
      return {
        w: 800,
        h: 326,
        alt: t("SimpleDB volcano operator tree: Aggregate pulls from Join, which pulls from Filter over SeqScan Table A and SeqScan Table B backed by BufferPool and HeapFile."),
        body: (
          <>
            <Node x={290} y={16} w={220} h={46} icon="layers" title={t("Aggregate")} sub={t("Group / sum tuples")} />
            <Flow p={[[400, 92], [400, 64]]} tone="primary" />
            <Node x={290} y={94} w={220} h={46} icon="grid" title={t("Join")} sub={t("Match predicate")} tone="primary" />

            <Flow p={[[200, 174], [200, 156], [350, 156], [350, 142]]} tone="primary" />
            <Flow p={[[600, 174], [600, 156], [450, 156], [450, 142]]} tone="primary" />

            <Node x={90} y={176} w={220} h={46} icon="shield" title={t("Filter")} sub={t("Apply WHERE clause")} />
            <Node x={490} y={176} w={220} h={46} icon="file" title={t("Scan · Table B")} sub={t("Sequential page iterator")} />

            <Flow p={[[200, 254], [200, 224]]} tone="muted" />
            <Flow p={[[600, 254], [600, 224]]} tone="success" />

            <Node x={90} y={256} w={220} h={48} icon="file" title={t("Scan · Table A")} sub={t("Sequential page iterator")} />
            <Node x={490} y={256} w={220} h={48} icon="database" title={t("BufferPool / HeapFile")} sub={t("4 KiB stored pages")} tone="success" />
          </>
        ),
      };

    case "search":
      return {
        w: 800,
        h: 280,
        alt: t("333gle C++ HTTP search pipeline: browser request arrives at IPv6 ServerSocket, dispatches to a 100-thread pthread ThreadPool, HttpConnection parses headers, QueryProcessor reads prebuilt inverted indices, and formats ranked HTML."),
        body: (
          <>
            <Node x={16} y={108} w={152} h={62} icon="browser" title={t("HTTP Client")} sub={t("GET /query?terms=hello")} />
            <Flow p={[[168, 139], [190, 139], [190, 82], [216, 82]]} tone="primary" />

            <Zone x={198} y={18} w={392} h={244} label={t("C++ Search Server (POSIX · Valgrind checked)")} tone="blue" />
            <Node x={218} y={56} w={164} h={54} icon="globe" title={t("ServerSocket")} sub={t("AF_INET6 accept()")} />
            <Flow p={[[382, 83], [408, 83]]} tone="primary" />

            <Node x={410} y={56} w={162} h={54} icon="cpu" title={t("ThreadPool")} sub={t("100 pthread workers")} tone="primary" />
            <Flow p={[[491, 110], [491, 148]]} tone="primary" />

            <Node x={410} y={150} w={162} h={54} icon="code" title={t("HttpConnection")} sub={t("Parse until \\r\\n\\r\\n")} />
            <Flow p={[[410, 177], [384, 177]]} tone="primary" />

            <Node x={218} y={150} w={164} h={54} icon="database" title={t("QueryProcessor")} sub={t("libhw3 inverted index")} tone="success" />

            <text className="td-footnote" x={394} y={240} textAnchor="middle">
              {t("Static /static/ files routed through FileReader with traversal checks")}
            </text>

            <Flow p={[[590, 177], [608, 177], [608, 139], [626, 139]]} tone="success" />
            <Node x={628} y={108} w={156} h={62} icon="file" title={t("HTML Response")} sub={t("44 ranked matches")} tone="success" />
          </>
        ),
      };

    case "kernel":
      return {
        w: 480,
        h: 364,
        alt: t("xv6 RISC-V privilege separation: User Space shell and utilities cross the ecall/sret system call boundary into Kernel Space managing processes, virtual memory, and files on QEMU."),
        body: (
          <>
            <Zone x={16} y={14} w={448} h={92} label={t("User Space (RISC-V U-mode)")} tone="neutral" />
            <Node x={32} y={44} w={416} h={48} icon="terminal" title={t("Shell & utilities")} sub={t("sh · ls · cat · grep · usertests")} />

            <line className="td-trap-line" x1={16} y1={138} x2={464} y2={138} />
            <Pill x={66} y={128} w={348} text={t("ecall / sret · System call trap (usys.S → syscall.c)")} tone="amber" />

            <Flow p={[[170, 106], [170, 128]]} tone="primary" />
            <Flow p={[[170, 148], [170, 172]]} tone="primary" />
            <Flow p={[[310, 172], [310, 148]]} tone="muted" dashed />
            <Flow p={[[310, 128], [310, 106]]} tone="muted" dashed />

            <Zone x={16} y={174} w={448} h={124} label={t("Kernel Space (RISC-V S-mode)")} tone="green" />
            <Node x={30} y={208} w={132} h={68} icon="cpu" title={t("Processes")} sub={t("proc.c")} />
            <Node x={174} y={208} w={132} h={68} icon="layers" title={t("Memory")} sub={t("vm.c · buddy.c")} tone="primary" />
            <Node x={318} y={208} w={132} h={68} icon="file" title={t("Files")} sub={t("fs.c · log.c")} />

            <g transform="translate(16 314)">
              <rect className="td-hw-bar" width={448} height={34} rx={6} />
              <text className="td-hw-text" x={224} y={21} textAnchor="middle">
                {t("RISC-V 64-bit Hardware Emulation · QEMU + GDB")}
              </text>
            </g>
          </>
        ),
      };

    case "workspace":
      return {
        w: 440,
        h: 342,
        alt: t("Cypress implemented prototype shell: authentication routes lead into a multi-workspace sidebar and dashboard setup context; collaborative editor and AI summaries remain unbuilt."),
        body: (
          <>
            <Zone x={16} y={16} w={408} h={238} label={t("Implemented Next.js Application Shell")} tone="blue" />
            <Node x={32} y={48} w={376} h={48} icon="lock" title={t("Auth routes")} sub={t("Login · Signup · Session guard")} />

            <Flow p={[[122, 96], [122, 124]]} tone="primary" />
            <Flow p={[[318, 96], [318, 124]]} tone="primary" />

            <Node x={32} y={126} w={178} h={108} icon="layers" title={t("Sidebar nav")} sub={t("Switch workspaces")} />
            <Node x={230} y={126} w={178} h={108} icon="browser" title={t("Dashboard")} sub={t("Setup wizard · State")} tone="primary" />

            <Callout
              x={16}
              y={272}
              w={408}
              tone="amber"
              lines={[
                t("Implemented: accounts, workspaces & navigation"),
                t("Not built: collaborative editor & AI summaries"),
              ]}
            />
          </>
        ),
      };

    case "content":
      if (slug === "cypress") {
        return {
          w: 800,
          h: 244,
          alt: t("Cypress data layer: Next.js App Router talks through typed Drizzle ORM schemas (users, workspaces, collaborators) to Supabase PostgreSQL."),
          body: (
            <>
              <Node x={20} y={64} w={218} h={68} icon="browser" title={t("Next.js App Router")} sub={t("Auth · Setup · Sidebar")} />
              <Flow p={[[238, 98], [286, 98]]} tone="primary" label={t("queries")} labelAt={[262, 88]} />

              <Node x={288} y={64} w={224} h={68} icon="code" title={t("Drizzle ORM")} sub={t("users · workspaces · collaborators")} tone="primary" />
              <Flow p={[[512, 98], [560, 98]]} tone="success" label={t("SQL")} labelAt={[536, 88]} />

              <Node x={562} y={64} w={218} h={68} icon="database" title={t("Supabase Postgres")} sub={t("Managed DB + Auth")} tone="success" />

              <Callout
                x={140}
                y={166}
                w={520}
                tone="neutral"
                lines={[t("Typed schema & migrations live in TypeScript; editor & AI remain unbuilt.")]}
              />
            </>
          ),
        };
      }
      return {
        w: 800,
        h: 294,
        alt: t("ClipHop content model: Next.js client with Google OAuth reads and publishes creators, video posts, topics, follows, reactions, and messages in Sanity CMS."),
        body: (
          <>
            <Node x={16} y={64} w={196} h={58} icon="browser" title={t("Next.js Client")} sub={t("Feed · Search · Profiles")} />
            <Node x={16} y={168} w={196} h={54} icon="lock" title={t("Google OAuth 2.0")} sub={t("Creator sign-in")} />
            <Flow p={[[114, 168], [114, 124]]} tone="muted" dashed />
            <Flow p={[[212, 93], [268, 93]]} tone="primary" label={t("GROQ")} labelAt={[240, 84]} />

            <Zone x={270} y={18} w={514} h={258} label={t("Sanity CMS Document Graph")} tone="blue" />
            <Node x={290} y={64} w={172} h={56} icon="user" title={t("Creator")} sub={t("Profile · Follows")} tone="primary" />
            <Flow p={[[462, 92], [516, 92]]} tone="primary" label={t("publishes")} labelAt={[489, 83]} />

            <Node x={518} y={64} w={244} h={56} icon="video" title={t("Video Post")} sub={t("Asset · Topic · Likes · Comments")} tone="success" />
            <Flow p={[[376, 120], [376, 174]]} tone="muted" dashed />
            <Flow p={[[640, 120], [640, 174]]} tone="muted" dashed />

            <Node x={290} y={176} w={172} h={54} icon="file" title={t("Messages")} sub={t("Direct threads")} />
            <Node x={518} y={176} w={244} h={54} icon="grid" title={t("Topic Index")} sub={t("Filter feed without reload")} />
          </>
        ),
      };

    case "practice":
      return {
        w: 800,
        h: 288,
        alt: t("LeetCode Clone browser execution loop: split-pane code editor feeds user JavaScript into the Acorn AST parser to extract the function cleanly, runs bundled test cases in-browser, and syncs solved status and likes to Firebase."),
        body: (
          <>
            <Zone x={16} y={18} w={544} h={252} label={t("In-Browser Coding Loop")} tone="blue" />
            <Node x={32} y={58} w={152} h={58} icon="browser" title={t("Split Editor")} sub={t("Two Sum · Keys")} />
            <Flow p={[[184, 87], [212, 87]]} tone="primary" />

            <Node x={214} y={58} w={156} h={58} icon="code" title={t("Acorn Parser")} sub={t("JS AST extraction")} tone="primary" />
            <Flow p={[[370, 87], [398, 87]]} tone="success" />

            <Node x={400} y={58} w={144} h={58} icon="check" title={t("Test Runner")} sub={t("Bundled cases")} tone="success" />

            <Callout
              x={32}
              y={162}
              w={512}
              tone="neutral"
              lines={[
                t("Acorn AST parsing extracts the target function cleanly even with"),
                t("helper functions or comments above the signature (runs in-browser)."),
              ]}
            />

            <Zone x={586} y={18} w={198} h={252} label={t("Firebase Backend")} tone="neutral" />
            <Flow p={[[108, 116], [108, 144], [685, 144], [685, 118]]} tone="muted" dashed label={t("sync solved / likes")} labelAt={[685, 158]} />
            <Node x={602} y={58} w={166} h={58} icon="database" title={t("Auth & Firestore")} sub={t("Solved · Likes · Profile")} />
          </>
        ),
      };

    case "itinerary-check":
      return {
        w: 800,
        h: 290,
        alt: t("Poreia Cloudflare Worker validation pipeline: user prompt capped at 1,600 chars gets JSON from the model, checked by Zod and destination token matching, with one corrective retry on drift before rendering."),
        body: (
          <>
            <Zone x={196} y={18} w={388} h={254} label={t("Cloudflare Worker (Hono · provider.ts)")} tone="blue" />

            <Node x={14} y={108} w={152} h={60} icon="user" title={t("User prompt")} sub={t("≤ 1,600 chars")} />
            <Flow p={[[166, 138], [184, 138], [184, 83], [212, 83]]} tone="primary" />

            <Node x={214} y={56} w={158} h={54} icon="spark" title={t("LLM JSON reply")} sub={t("Untrusted output")} tone="amber" dashed />
            <Flow p={[[372, 83], [404, 83]]} tone="primary" />

            <Node x={406} y={56} w={162} h={54} icon="shield" title={t("Zod + Drift check")} sub={t("Schema · Destination")} tone="primary" />
            <Flow p={[[487, 110], [487, 156]]} tone="danger" dashed label={t("drifted")} labelAt={[516, 136]} />

            <Node x={304} y={158} w={212} h={54} icon="clock" title={t("1 Corrective retry")} sub={t("Keep original destination")} tone="amber" />
            <Flow p={[[304, 185], [292, 185], [292, 112]]} tone="muted" dashed />

            <text className="td-footnote" x={390} y={248} textAnchor="middle">
              {t("Invalid JSON fails cleanly, never a partial trip.")}
            </text>

            <Flow p={[[568, 83], [602, 83], [602, 138], [618, 138]]} tone="success" label={t("pass")} labelAt={[602, 73]} />
            <Node x={620} y={108} w={166} h={60} icon="grid" title={t("Unified Views")} sub={t("Days · Leaflet · Budget")} tone="success" />
          </>
        ),
      };
  }
}

export function ProjectDiagram({ kind, slug }: { kind: DiagramKind; slug: string }) {
  const enSvg = renderSvg(kind, slug, (text) => text);
  const zhSvg = renderSvg(kind, slug, (text) => diagramZh[text] ?? text);
  const compact = enSvg.w <= 520;
  return (
    <div
      className={`tech-diagram${compact ? " tech-diagram-compact" : ""} diagram-${kind}`}
      data-diagram={kind}
    >
      <L
        en={
          <svg viewBox={`0 0 ${enSvg.w} ${enSvg.h}`} role="img" aria-label={enSvg.alt}>
            {enSvg.body}
          </svg>
        }
        zh={
          <svg viewBox={`0 0 ${zhSvg.w} ${zhSvg.h}`} role="img" aria-label={zhSvg.alt}>
            {zhSvg.body}
          </svg>
        }
      />
    </div>
  );
}
