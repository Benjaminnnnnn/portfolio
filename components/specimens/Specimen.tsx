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
  return <div className="sp-co">
    {["companion-headphones", "companion-star", "companion-player"].map((name, i) => <img key={name} className={`sp-co-obj sp-co-obj-${i}`} src={img(name)} alt="" />)}
  </div>;
}

function PpeMotion() {
  // Schematic trace, not recorded data. Task names from the tool's catalogue.
  const trace = "M0,30 C6,10 10,50 16,30 S26,10 32,30 S42,50 48,30 L52,30 C58,52 66,52 72,30 S86,52 92,30 L98,30 C104,4 110,4 116,30 S128,4 134,30 L140,30 C150,26 160,34 170,30 S186,28 196,30";
  return <div className="sp-ppe">
    <svg viewBox="0 0 196 60" preserveAspectRatio="none" aria-hidden="true">
      <path d={trace} className="sp-ppe-trace" />
      {[50, 96, 138].map((x, i) => <line key={x} x1={x} x2={x} y1="2" y2="58" className="sp-ppe-cut" style={{ ["--i" as string]: i }} />)}
    </svg>
    <div className="sp-ppe-tasks"><span>walking</span><span>squat</span><span>overhead</span><span>balance</span></div>
  </div>;
}

function Cloud() {
  // The services the seven projects ran on, as the providers' own architecture icons.
  const clouds = [
    ["aws", "AWS", ["ec2:EC2", "elb:Load Balancing", "cloudwatch:CloudWatch", "emr:EMR", "s3:S3"]],
    ["google-cloud", "Google Cloud", ["gke:GKE", "cloud-run:Cloud Run", "vertex-ai:Vertex AI", "app-engine:App Engine", "speech-to-text:Speech-to-Text"]],
    ["azure", "Azure", ["aks:AKS", "front-door:Front Door", "azure-mysql:MySQL", "cosmos-db:Cosmos DB", "azure-redis:Redis"]],
  ] as const;
  const icon = (name: string) => withBasePath(`/cloud-icons/${name}.svg`);
  return <div className="sp-cloud">
    <strong className="sp-cloud-title"><L en="Seven systems on AWS, Google Cloud and Azure" zh="在 AWS、Google Cloud 與 Azure 上打造的七個系統" /></strong>
    <p className="sp-cloud-topics"><L en="Autoscaling · Kubernetes · Spark · Databases · Streaming · Machine learning" zh="自動擴展 · Kubernetes · Spark · 資料庫 · 串流處理 · 機器學習" /></p>
    {clouds.map(([logo, name, services]) => <div className="sp-cloud-row" key={name}>
      <span className="sp-cloud-provider"><img src={icon(logo)} alt="" />{name}</span>
      {services.map(service => {
        const [file, label] = service.split(":");
        return <span className="sp-cloud-svc" key={file}><img src={icon(file)} alt="" /><small>{label}</small></span>;
      })}
    </div>)}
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
  companion: Companion, "ppe-motion": PpeMotion,
};

export function Specimen({ slug }: { slug: string }) {
  const Piece = pieces[slug];
  return <div className={`specimen specimen-${slug}`} aria-hidden="true">{Piece ? <Piece /> : null}</div>;
}
