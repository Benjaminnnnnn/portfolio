import type { ReactNode } from "react";
import type { DiagramKind } from "@/data/project-visuals";
import { diagramZh } from "@/data/projects-zh-TW";
import { L } from "./site/LocaleProvider";

function Box({ label, children, tone = "" }: { label: string; children?: ReactNode; tone?: string }) {
  return <div className={`diagram-box ${tone}`}><strong>{label}</strong>{children ? <span>{children}</span> : null}</div>;
}

function Arrow({ children, up }: { children?: ReactNode; up?: boolean }) {
  return <div className="diagram-arrow"><span>{children}</span><b aria-hidden="true">{up ? "↑" : "↓"}</b></div>;
}

function draw(kind: DiagramKind, slug: string, t: (text: string) => string) {
  let drawing: ReactNode;
  switch (kind) {
    case "buffer":
      drawing = <div><div className="diagram-topline"><span>{t("BUFFER POOL")}</span><span>{t("4 KiB / page")}</span></div><div className="page-slots">{["P01", "P02", "P03", "Free"].map((p, i) => <div className={i === 3 ? "empty" : ""} key={p}><span>{t(p)}</span>{i < 3 && <div className="page-lines" aria-hidden="true">▰ ▰<br />▰ ▰<br />▰ ▰</div>}</div>)}</div><div className="diagram-pair"><Arrow>{t("cache hit · return")}</Arrow><Arrow>{t("cache miss · read")}</Arrow></div><div className="diagram-pair"><Box label={t("Query operator")}>{t("Use the cached page")}</Box><Box label={t("Heap file")} tone="accent">{t("Load a page from disk")}</Box></div></div>;
      break;
    case "transactions":
      drawing = <div><Box label={t("Transaction holds page locks")}>{t("Pages may contain uncommitted changes")}</Box><div className="diagram-pair"><Arrow>{t("commit")}</Arrow><Arrow>{t("abort")}</Arrow></div><div className="diagram-pair"><Box label={t("Flush dirty pages")} tone="accent">{t("Write changes to disk")}</Box><Box label={t("Restore pages")}>{t("Read the disk version")}</Box></div><Arrow>{t("both paths")}</Arrow><Box label={t("Release locks")} /></div>;
      break;
    case "operators":
      drawing = slug === "xv6" ? <div className="kernel-resources"><Box label={t("Process")}>{t("Execution state")}</Box><div className="branch-line" /><div className="diagram-trio"><Box label={t("Memory")}>{t("Address space")}</Box><Box label={t("Files")}>{t("Open descriptors")}</Box><Box label={t("CPU")}>{t("Saved registers")}</Box></div><div className="diagram-footnote">{t("The teaching kernel manages these resources.")}</div></div> : <div className="operator-tree"><Box label={t("Aggregate")} /><Arrow /><Box label={t("Join")} tone="accent" /><div className="branch-line" /><div className="diagram-pair"><div><Box label={t("Filter")} /><Arrow /><Box label={t("Scan · table A")} /></div><div><Box label={t("Scan · table B")} /><Arrow /><Box label={t("Stored pages")} /></div></div></div>;
      break;
    case "rules":
      drawing = <div><div className="token-row" aria-hidden="true">{["#eadfc7", "#4d78b7", "#57916e", "#be516c", "#535659"].map(c => <i key={c} style={{ background: c }} />)}</div><Box label={t("Player action")}>{t("Take tokens · reserve · purchase")}</Box><Arrow /><div className="rule-gate"><span>{t("Current turn?")}</span><span>{t("Move allowed?")}</span><span>{t("Enough resources?")}</span></div><div className="diagram-pair"><Arrow>{t("invalid")}</Arrow><Arrow>{t("valid")}</Arrow></div><div className="diagram-pair"><Box label={t("Keep current state")} /><Box label={t("Apply and share")} tone="accent">{t("Connected players receive the update")}</Box></div></div>;
      break;
    case "frames":
      drawing = <div><div className="frame-strip">{[0, 1, 2].map(i => <div className={i === 1 ? "active" : ""} key={i}><div className="mini-grid" aria-hidden="true">{Array.from({ length: 20 }, (_, n) => <i className={n < 4 + i * 3 ? "visited" : ""} key={n} />)}</div><span>{t("Frame")} {i + 1}</span></div>)}</div><Arrow>{t("active frame + question")}</Arrow><Box label={t("Tutor context")} tone="accent">{t("Algorithm · current state · learner's question")}</Box><Arrow /><div className="diagram-pair"><Box label={t("Gemini")} /><Box label={t("OpenAI")} /></div></div>;
      break;
    case "workspace":
      drawing = <div className="workspace-map"><aside><strong>{t("Account")}</strong><span>{t("Workspace A")}</span><span>{t("Workspace B")}</span></aside><div><span className="diagram-topline">{t("WORKSPACE A")}</span><Box label={t("Dashboard")} tone="accent">{t("Workspace context")}</Box><div className="skeleton-records" aria-hidden="true"><i /><i /><i /></div><p>{t("Navigation and account setup are implemented. A complete editor is not established.")}</p></div></div>;
      break;
    case "practice":
      drawing = <div className="practice-map"><div><span>{t("PROBLEM")}</span><strong>{t("Two Sum")}</strong><p>{t("Find the two values that add up to the target.")}</p><code>[2, 7, 11, 15]<br />target = 9</code></div><div><span>{t("SOLUTION")}</span><div className="code-lines" aria-hidden="true"><i /><i /><i /><i /></div><div className="practice-result"><span>{t("Expected output")}</span><code>[0, 1]</code></div></div></div>;
      break;
    case "search":
      drawing = <div><div className="search-query"><span aria-hidden="true">⌕</span><code>{t("hello")}</code><span>{t("HTTP request")}</span></div><Arrow /><Box label={t("Listening socket → thread pool")} tone="accent">{t("A worker handles the accepted connection")}</Box><Arrow /><div className="diagram-pair"><Box label={t("Prepared index")}>{t("Read matching documents")}</Box><Box label={t("HTML response")}>{t("Format the results")}</Box></div></div>;
      break;
    case "kernel":
      drawing = <div className="kernel-map"><div><span>{t("USER SPACE")}</span><Box label={t("Shell and utilities")}>{t("User programs")}</Box></div><div className="syscall-boundary">{t("↓ system call boundary ↑")}</div><div><span>{t("KERNEL SPACE")}</span><div className="diagram-trio"><Box label={t("Processes")} /><Box label={t("Memory")} /><Box label={t("Files")} /></div></div><div className="kernel-base">{t("RISC-V · QEMU")}</div></div>;
      break;
    case "itinerary-check":
      drawing = <div><Box label={t("One sentence")}>{t("Place · mood · length · budget")}</Box><Arrow>{t("fixed JSON shape")}</Arrow><Box label={t("Model reply")} tone="muted">{t("Untrusted until checked")}</Box><Arrow /><div className="rule-gate"><span>{t("Valid JSON?")}</span><span>{t("Matches the schema?")}</span><span>{t("Same destination?")}</span></div><div className="diagram-pair"><Arrow>{t("destination drifted")}</Arrow><Arrow>{t("all pass")}</Arrow></div><div className="diagram-pair"><Box label={t("Ask once more")}>{t("With an explicit correction")}</Box><Box label={t("Show the itinerary")} tone="accent">{t("Days · map · budget")}</Box></div><div className="diagram-footnote">{t("Invalid JSON or a schema failure returns an error, not a partial trip.")}</div></div>;
      break;
    case "refund-gate":
      drawing = <div className="check-matrix"><div className="diagram-topline"><span>{t("CHECK")}</span><span>{t("STOPS")}</span></div>{[["Signed in", "Session token, read on the server", "Anonymous requests"], ["Confirmed", "The user said yes in this turn", "Speculative refunds"], ["Valid input", "Order ID and reason", "Malformed arguments"], ["Owner", "Order belongs to the session user", "Refunding someone else's order"], ["Not refunded", "Order is still confirmed or paid", "Double refunds"], ["Event not ended", "Fails closed", "Refunds after the event"], ["Under ceiling", "$10,000 by default", "Large refunds without a person"]].map(([name, label, target], i) => <div className="check-row" key={name}><b>{String(i + 1).padStart(2, "0")}</b><div><strong>{t(name)}</strong><small>{t(label)}</small></div><span>{t(target)}</span></div>)}<p>{t("Order of checks in the refund tool. The model supplies none of the identity.")}</p></div>;
      break;
    case "refund-recovery":
      drawing = <div><Box label={t("confirmed / paid")}>{t("Order before the refund")}</Box><Arrow>{t("guarded transaction")}</Arrow><Box label={t("refund_pending")} tone="accent">{t("Written before the payment call")}</Box><Arrow>{t("payment provider · idempotency key")}</Arrow><div className="diagram-pair"><Box label={t("refunded")}>{t("Tickets cancelled · email sent")}</Box><Box label={t("Call failed")} tone="muted">{t("Order stays pending")}</Box></div><div className="diagram-pair"><Arrow /><Arrow>{t("sweep every 5 minutes")}</Arrow></div><div className="diagram-pair"><Box label={t("Done")} /><Box label={t("Ask the provider")}>{t("Complete or roll back")}</Box></div><div className="diagram-footnote">{t("The sweep picks up orders pending for more than 10 minutes.")}</div></div>;
      break;
    case "model3d":
      drawing = <div><Box label={t("Photo of an object")}>{t("From the iPhone camera or library")}</Box><Arrow>{t("submit")}</Arrow><Box label={t("Image-to-3D model")} tone="accent">{t("Meshy 6 through Wavespeed · prediction ID")}</Box><Arrow>{t("poll status")}</Arrow><div className="diagram-pair"><Box label={t("Processing")}>{t("Keep polling")}</Box><Box label={t("Completed")}>{t("Download the GLB")}</Box></div><div className="diagram-pair"><div /><Arrow>{t("convert once")}</Arrow></div><div className="diagram-pair"><div /><Box label={t("USDZ, cached")} tone="accent">{t("Shown and spun on iOS")}</Box></div></div>;
      break;
    case "splat-blocks":
      drawing = <div><div className="diagram-pair splat-plans"><div className="splat-plan"><i /></div><div className="splat-plan is-split"><i /><i /><i /><i /></div></div><div className="diagram-pair"><Arrow>{t("one run")}</Arrow><Arrow>{t("four runs, then merge")}</Arrow></div><div className="diagram-pair"><Box label={t("25.14 dB")}>{t("45% of memory · 32 min")}</Box><Box label={t("25.24 dB")} tone="accent">{t("37% of memory · 2 h")}</Box></div><div className="diagram-footnote">{t("Neighbouring blocks overlap by 20%. Each keeps only its own core, so the overlap is trained twice and stored once.")}</div></div>;
      break;
    case "pair-checks":
      drawing = <div className="check-matrix"><div className="diagram-topline"><span>{t("CHECK")}</span><span>{t("STOPS")}</span></div>{[["Not the same file twice", "Two different recordings", "A copy with a new label"], ["Same person", "Each person against themselves", "Differences between bodies"], ["Same routine", "Both followed one protocol", "Different exercises"], ["Clean data", "No gaps or timing errors", "Broken recordings"], ["Different gear", "The one thing that changed", "Gear compared with itself"], ["Cuts confirmed", "A person checked every exercise", "Unchecked or outdated cuts"], ["Matching exercises", "A squat against a squat", "A squat against a lunge"]].map(([name, label, target], i) => <div className="check-row" key={name}><b>{String(i + 1).padStart(2, "0")}</b><div><strong>{t(name)}</strong><small>{t(label)}</small></div><span>{t(target)}</span></div>)}<p>{t("One pair describes. It gives no overall score and makes no claim about cause.")}</p></div>;
      break;
    case "motion-architecture":
      drawing = <div><div className="diagram-pair"><Box label={t("Browser app")}>{t("What the operator sees, with the 3D body")}</Box><Box label={t("Command line")}>{t("Exports from the Xsens software")}</Box></div><Arrow>{t("talks only to this computer, 127.0.0.1")}</Arrow><Box label={t("App services")}>{t("Import, cut, measure, compare, report")}</Box><Arrow /><Box label={t("The rules")} tone="accent">{t("What a trial, an exercise and a fair comparison are")}</Box><Arrow up>{t("plug in")}</Arrow><div className="diagram-trio"><Box label={t("Xsens reader")}>{t("The only code that reads the suit’s files")}</Box><Box label={t("Local storage")}>{t("SQLite for results, Parquet for motion")}</Box><Box label={t("Reports")}>{t("HTML, CSV, JSON and ZIP")}</Box></div><div className="diagram-footnote">{t("Dependencies point inward. A test fails if one points the wrong way.")}</div></div>;
      break;
    case "content": {
      drawing = slug === "cypress" ? <div className="entity-drawing"><Box label={t("Next.js interface")}>{t("Accounts · workspaces · navigation")}</Box><Arrow>{t("backend services")}</Arrow><Box label={t("Supabase")} tone="accent">{t("PostgreSQL data")}</Box><div className="entity-storage">{t("Drizzle describes the database model in TypeScript.")}</div></div>
        : <div className="entity-drawing"><Box label={t("Creator")} tone="accent" /><div className="branch-line" /><div className="diagram-pair"><Box label={t("Profile")}>{t("Creator information")}</Box><div><Box label={t("Videos")}>{t("Published clips")}</Box><Arrow /><Box label={t("Reactions")} /></div></div><div className="diagram-footnote">{t("Content stored through Sanity · conceptual view")}</div></div>;
      break;
    }
  }
  return drawing;
}

// Labels are looked up in diagramZh; anything missing stays English.
export function ProjectDiagram({ kind, slug }: { kind: DiagramKind; slug: string }) {
  return <div className={`project-diagram diagram-${kind}`} data-diagram={kind}>
    <L en={draw(kind, slug, text => text)} zh={draw(kind, slug, text => diagramZh[text] ?? text)} />
  </div>;
}
