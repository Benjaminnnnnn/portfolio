import { LoopVideo } from "@/components/LoopVideo";
import { withBasePath } from "@/lib/base-path";
import { L } from "@/components/site/LocaleProvider";

// One graphic object per project, built from that project's own material:
// its states, its data, its UI vocabulary. Sized in container units so the
// same piece works as a card, a case-study cover and a thumbnail.

const img = (name: string) => withBasePath(`/project-media/specimens/${name}.webp`);

function Handpick() {
  return <div className="sp-handpick" style={{ ["--hp-photo" as string]: `url(${img("handpick-cinque-terre")})` }}>
    <div className="sp-handpick-stack">
      <img className="sp-hp-back sp-hp-2" src={img("handpick-latte-art")} alt="" />
      <img className="sp-hp-back sp-hp-1" src={img("handpick-golden-puppy")} alt="" />
      <div className="sp-hp-top"><img src={img("handpick-cinque-terre")} alt="" /><span className="sp-hp-stamp">DELETE</span></div>
    </div>
    <div className="sp-handpick-actions"><span>↓ Keep</span><span>✕ Delete</span></div>
  </div>;
}

function Splendor() {
  const gems = ["#f4f1ea", "#2f5fd0", "#1e9e62", "#d8264f", "#2a2b30", "#f2c21b"];
  return <div className="sp-splendor">
    <div className="sp-splendor-hand">
      {[["splendor-sapphire", 2], ["splendor-noble", 3], ["splendor-ruby", 4], ["splendor-emerald", 1]].map(([name, pts], i) =>
        <div className={`sp-sp-card sp-sp-card-${i}`} key={name}><img src={img(String(name))} alt="" /><b>{pts}</b></div>)}
    </div>
    <div className="sp-splendor-gems">{gems.map((c) => <i key={c} style={{ background: c }} />)}</div>
  </div>;
}

function AlgoExplorer() {
  // A 14×8 grid; the path is the one A* returned in the capture, simplified.
  // Walls never sit on the path; the path is the route A* returned.
  const walls = ["2,0", "5,0", "9,0", "0,2", "4,2", "7,1", "8,1", "10,1", "8,3", "10,3", "12,3", "3,4", "5,4", "6,4", "7,4", "13,4", "2,5", "3,5", "8,5", "12,5", "4,6", "5,6", "6,6", "10,6", "1,7", "9,7"];
  const path = "M1.5,1.5 H3.5 V3.5 H6.5 V2.5 H9.5 V4.5 H11.5 V6.5 H12.5";
  return <div className="sp-algo">
    <svg viewBox="0 0 14 8" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {Array.from({ length: 14 * 8 }, (_, i) => <rect key={i} x={i % 14 + .08} y={Math.floor(i / 14) + .08} width=".84" height=".84" rx=".12" className={walls.includes(`${i % 14},${Math.floor(i / 14)}`) ? "wall" : "cell"} />)}
      <path d={path} className="sp-algo-path" pathLength="1" />
      <rect x="1.08" y="1.08" width=".84" height=".84" rx=".12" className="start" />
      <rect x="12.08" y="6.08" width=".84" height=".84" rx=".12" className="goal" />
    </svg>
    <p className="sp-algo-label"><span>A*</span> frame 23/23 · path found</p>
  </div>;
}

function SimpleDb() {
  return <div className="sp-db">
    <p className="sp-db-title">BufferPool<span>numPages = 4 · 4 KiB</span></p>
    <div className="sp-db-slots">
      {["P01", "P02", "P03", "P04"].map((p, i) => <div key={p} className={`sp-db-slot${i === 0 ? " is-evicting" : ""}`}><span>{p}</span><i /><i /><i /><i /></div>)}
    </div>
    <p className="sp-db-call">getPage(tid, pid, perm)</p>
  </div>;
}

function PetClinic() {
  // Stage names from the repository Jenkinsfile, lightly shortened.
  const stages = ["Checkout", "Build", "Unit Tests", "SonarQube Analysis", "Quality Gate", "Docker Image", "DAST", "Deploy to VM", "Verify Deployment"];
  return <div className="sp-pc">
    <p className="sp-pc-title">spring-petclinic-pipeline <span>#2 · demo change</span></p>
    <ol className="sp-pc-stages">{stages.map((s, i) => <li key={s} style={{ ["--i" as string]: i }}><i>✓</i>{s}</li>)}</ol>
  </div>;
}

function Gle333() {
  return <div className="sp-333">
    <img src={img("333gle-logo")} alt="" />
    <div className="sp-333-search"><span className="sp-333-query">hello</span><b>Search</b></div>
    <p className="sp-333-count">44 results found for <strong>hello</strong></p>
  </div>;
}

function Xv6() {
  // Lines from the existing terminal capture.
  const lines = ["xv6...", "cpu0: starting 0", "init: starting sh", "$ ls", ".            1 1 512", "README       2 2 2327", "cat          2 3 13808", "grep         2 6 15636", "usertests    2 15 57008", "$ "];
  return <pre className="sp-xv6">{lines.map((l, i) => <span key={i} style={{ ["--i" as string]: i }}>{l}{i === lines.length - 1 ? <b className="sp-caret" /> : null}{"\n"}</span>)}</pre>;
}

function Cypress() {
  return <div className="sp-cy">
    <div className="sp-cy-card">
      <strong>Create A Workspace</strong>
      <small>Workspace Name</small>
      <div className="sp-cy-input"><span className="sp-cy-emoji">📈</span><span className="sp-cy-typed">Design team</span></div>
      <small>Workspace Logo</small>
      <div className="sp-cy-input sp-cy-file">Choose file</div>
      <b className="sp-cy-button">Create Workspace</b>
    </div>
  </div>;
}

function LeetCode() {
  return <div className="sp-lc">
    <div className="sp-lc-card">
      <p className="sp-lc-title">1. Two Sum <span>Easy</span></p>
      <p className="sp-lc-code">nums = [2,7,11,15], target = 9</p>
      <div className="sp-lc-cases">{["Case 1", "Case 2", "Case 3"].map((c, i) => <span key={c} style={{ ["--i" as string]: i }}>{c}</span>)}</div>
    </div>
  </div>;
}

function ClipHop() {
  const topics = [["🐾", "Animals"], ["💄", "Beauty"], ["😎", "Comedy"], ["🕺", "Dance"], ["</>", "Development"], ["🍜", "Food"], ["🎮", "Gaming"], ["🎵", "Music"], ["📰", "News"], ["🏅", "Sports"]];
  return <div className="sp-hop">{topics.map(([icon, t], i) => <span key={t} style={{ ["--i" as string]: i }}><em>{icon}</em>{t}</span>)}</div>;
}

function Poreia() {
  return <LoopVideo className="sp-bg" src="/project-media/poreia/tour" />;
}

// Height over time for the rubber ball: [% of the length, share of the drop]. Taken from
// `physics-anything materials ball --on card --ms 1400`; drawn as the trail, and played by both the ball and the notice.
const bounce = [[0,1],[1.1,.996],[2.4,.984],[3.6,.965],[4.7,.937],[5.9,.904],[7,.863],[8.1,.814],[9.4,.75],[10.6,.686],[11.7,.615],[13,.525],[14.1,.438],[15.3,.344],[16.6,.228],[17.7,.118],[18.9,0],[20.4,.099],[22,.185],[23.4,.251],[25,.311],[26.6,.356],[28,.385],[29.4,.404],[31,.41],[32.6,.402],[34,.384],[35.4,.353],[37,.306],[38.4,.252],[40,.179],[41.6,.092],[43,0],[45.3,.098],[46.4,.136],[47.4,.164],[48.6,.188],[49.7,.205],[50.7,.215],[51.9,.218],[52.9,.215],[54,.205],[55.1,.187],[56.1,.165],[57.1,.139],[58.3,.101],[59.4,.055],[60.6,0],[62.7,.068],[64.3,.104],[65.9,.125],[67.6,.133],[69.3,.124],[70.9,.101],[72.4,.065],[74.4,0],[75.9,.038],[77.1,.062],[78.4,.075],[79.7,.081],[81.1,.075],[82.4,.061],[83.7,.036],[85.1,0],[87.1,.036],[88.3,.046],[89.3,.049],[91.3,.038],[92.3,.024],[93.4,0],[95.1,.023],[96.7,.03],[98.3,.023],[100,0]];

function PhysicsAnything() {
  return <div className="sp-pa" style={{ "--pa-bounce": `linear(${bounce.map(([at, h]) => `${+(1 - h).toFixed(3)} ${at}%`).join(", ")})` } as React.CSSProperties}>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points={bounce.map(([at, h]) => `${at},${100 - h * 100}`).join(" ")} /></svg>
    {([["64%", 31, .41], ["73%", 51.9, .218], ["78%", 67.6, .133]] as const).map(([kept, at, h]) => <b key={kept} style={{ "--at": at, "--h": h } as React.CSSProperties}>{kept}</b>)}
    <span className="sp-pa-ball"><i /></span>
    <div className="sp-pa-notice"><i>✓</i><p>Changes saved<small>Just now</small></p><span>Undo</span></div>
    <p className="sp-pa-key"><span><L en="speed kept at each bounce" zh="每次落地保留的速度" /></span><span><L en="notice, 1400 ms" zh="通知，1400 毫秒" /></span></p>
  </div>;
}

function TartanTickets() {
  // Wording from Scotty's system prompt, placeholders included.
  return <div className="sp-tt">
    <img className="sp-bg" src={withBasePath("/project-media/tartan-tickets.webp")} alt="" />
    <div className="sp-tt-card">
    <p className="sp-tt-name">Scotty <span>AI Assistant</span></p>
    <p className="sp-tt-msg">You're requesting a full refund of $X.XX for order TARTAN-XXX (N ticket(s)). This will cancel all tickets in the order. Confirm? (yes/no)</p>
    <div className="sp-tt-reply"><span>yes</span><code>userConfirmed: true</code></div>
    </div>
  </div>;
}

function Companion() {
  // The web demo's reading nook turning through the seasons.
  return <LoopVideo className="sp-bg" src="/project-media/specimens/companion-room" />;
}

function PpeMotion() {
  // MSA's own G1 product shot beside one change MotionSense measured: subject S4's hip
  // range in the deep squat, in pants and boots, then with the G1 added.
  return <div className="sp-msa">
    <img className="sp-msa-product" src={withBasePath("/project-media/specimens/msa-g1-scba.webp")} alt="" />
    <div className="sp-msa-data">
      <span className="sp-msa-label"><L en="Subject S4 · deep squat · hip" zh="受試者 S4 · 深蹲 · 髖關節" /></span>
      <strong className="sp-msa-delta">−25.1°</strong>
      <span className="sp-msa-note"><L en="of hip movement with the G1 on" zh="背上 G1 後少掉的髖關節活動" /></span>
      <div className="sp-msa-bars">
        <div style={{ "--v": "90.6%" } as React.CSSProperties}><span><L en="Pants and boots" zh="防火褲和靴子" /></span><b>126.9°</b><i /></div>
        <div className="is-g1" style={{ "--v": "72.7%", "--was": "90.6%" } as React.CSSProperties}><span>+ MSA G1 SCBA</span><b>101.8°</b><i /></div>
      </div>
    </div>
  </div>;
}

function Cloud() {
  // The services the seven projects ran on, as the providers' own architecture icons,
  // laid out on a canvas with one cloud selected the way a design tool shows it.
  const clouds = [
    ["aws", "AWS", ["ec2", "elb", "cloudwatch", "emr", "s3"]],
    ["google-cloud", "Google Cloud", ["gke", "cloud-run", "vertex-ai", "app-engine", "speech-to-text"]],
    ["azure", "Azure", ["aks", "front-door", "azure-mysql", "cosmos-db", "azure-redis"]],
  ] as const;
  const icon = (name: string) => withBasePath(`/cloud-icons/${name}.svg`);
  return <div className="sp-cloud">
    {clouds.map(([logo, name, services]) => <div className="sp-cloud-row" key={name}>
      <img className="sp-cloud-logo" src={icon(logo)} alt="" />
      {services.map(file => <img key={file} src={icon(file)} alt="" />)}
    </div>)}
    <div className="sp-cloud-select" aria-hidden="true">
      <i /><i /><i /><i />
      <b><span><L en="Google Cloud · 5 services" zh="Google Cloud · 5 項服務" /></span><span><L en="3 clouds · 7 systems" zh="3 個雲端 · 7 個系統" /></span></b>
    </div>
  </div>;
}

function City3d() {
  // One flight rendered twice in the viewer, as points and as splats, with a line sweeping between them.
  return <LoopVideo className="sp-bg" src="/project-media/city-3d/city" />;
}

const pieces: Record<string, () => React.JSX.Element> = {
  "city-3d": City3d, cloud: Cloud, handpick: Handpick, splendor: Splendor, "algo-explorer": AlgoExplorer, "simple-db": SimpleDb,
  "petclinic-devops": PetClinic, "333gle": Gle333, xv6: Xv6, cypress: Cypress,
  "leetcode-clone": LeetCode, cliphop: ClipHop, poreia: Poreia, "tartan-tickets": TartanTickets,
  companion: Companion, "ppe-motion": PpeMotion, "physics-anything": PhysicsAnything,
};

export function Specimen({ slug }: { slug: string }) {
  const Piece = pieces[slug];
  return <div className={`specimen specimen-${slug}`} aria-hidden="true">{Piece ? <Piece /> : null}</div>;
}
