import type { ReactNode } from "react";
import type { ArchKind } from "@/data/project-visuals";
import { withBasePath } from "@/lib/base-path";
import { cloudDiagramZh } from "@/data/projects-zh-TW";
import { L } from "./site/LocaleProvider";

// Architecture drawings for the Cloud case study, in the Google Cloud diagram
// style. Service icons are the official AWS, Google Cloud and Azure architecture
// icons; project logos come from the Iconify "logos" set (public/cloud-icons).
const src = (name: string) => withBasePath(`/cloud-icons/${name}.svg`);
type Pt = [number, number];

function Card({ x, y, w = 184, icon, title, sub, dashed }: { x: number; y: number; w?: number; icon?: string; title: string; sub?: string; dashed?: boolean }) {
  const tx = icon ? 52 : 14;
  return <g transform={`translate(${x} ${y})`}>
    <rect className={dashed ? "arch-card arch-card-dashed" : "arch-card"} width={w} height={52} rx={4} />
    {icon && <image href={src(icon)} x={10} y={10} width={32} height={32} />}
    <text className="arch-title" x={tx} y={sub ? 23 : 31}>{title}</text>
    {sub && <text className="arch-sub" x={tx} y={40}>{sub}</text>}
  </g>;
}

function Zone({ x, y, w, h, label, tone = "cloud", logo }: { x: number; y: number; w: number; h: number; label: string; tone?: string; logo?: string }) {
  return <g>
    <rect className={`arch-zone arch-zone-${tone}`} x={x} y={y} width={w} height={h} rx={8} />
    {logo && <image href={src(logo)} x={x + 12} y={y + 10} width={20} height={20} />}
    <text className="arch-zone-label" x={x + (logo ? 40 : 14)} y={y + 25}>{label}</text>
  </g>;
}

function Flow({ p, dashed }: { p: Pt[]; dashed?: boolean }) {
  const [[x1, y1], [x2, y2]] = p.slice(-2);
  return <g className={dashed ? "arch-flow arch-dashed" : "arch-flow"}>
    <polyline points={p.join(" ")} />
    <path d="M0 0-9-5v10z" transform={`translate(${x2} ${y2}) rotate(${Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI})`} />
  </g>;
}

const Label = ({ x, y, children }: { x: number; y: number; children: ReactNode }) => <text className="arch-label" x={x} y={y}>{children}</text>;

function Note({ x, y, w, lines }: { x: number; y: number; w: number; lines: string[] }) {
  return <g className="arch-note">
    <rect x={x} y={y} width={w} height={16 + lines.length * 18} rx={4} />
    {lines.map((line, i) => <text key={line} x={x + 12} y={y + 24 + i * 18}>{line}</text>)}
  </g>;
}

const diagrams = (t: (text: string) => string): Record<ArchKind, { h: number; alt: string; draw: ReactNode }> => ({
  autoscale: { h: 336, alt: t("On AWS, a load generator sends traffic to an Application Load Balancer. The balancer sends it to an Auto Scaling group of one or two EC2 servers. A CloudWatch alarm on requests per server adds or removes the second server."), draw: <>
    <Zone x={16} y={16} w={828} h={304} label={t("AWS")} logo="aws-cloud" />
    <Card x={36} y={136} w={176} icon="client" title={t("Load generator")} sub={t("EC2 · test traffic")} />
    <Card x={244} y={136} w={196} icon="elb" title={t("Load Balancer")} sub={t("Application (ALB)")} />
    <Zone x={472} y={92} w={352} h={116} label={t("Auto Scaling group · 1 to 2 servers")} tone="group" logo="ec2-auto-scaling" />
    <Card x={488} y={136} w={164} icon="ec2" title={t("EC2")} sub={t("m5.large · always on")} />
    <Card x={664} y={136} w={148} icon="ec2" title={t("EC2")} sub={t("Added under load")} dashed />
    <Card x={488} y={244} w={232} icon="cloudwatch" title={t("CloudWatch alarms")} sub={t("Requests per server, each minute")} />
    <Flow p={[[212, 162], [244, 162]]} />
    <Flow p={[[440, 162], [472, 162]]} />
    <Flow p={[[342, 188], [342, 270], [488, 270]]} dashed />
    <Label x={356} y={262}>{t("request count")}</Label>
    <Flow p={[[604, 244], [604, 208]]} />
    <Label x={616} y={231}>{t("add above 1,000 · remove below 900")}</Label>
  </> },
  containers: { h: 408, alt: t("Users reach Azure Front Door. Front Door sends /login, /profile and /chat to a GKE cluster on Google Cloud, and /login and /profile to an AKS cluster on Azure. Both clusters run the same Spring Boot services from one Helm chart. GitHub Actions deploys to both."), draw: <>
    <Card x={16} y={100} w={128} icon="users" title={t("Users")} sub={t("Web browser")} />
    <Card x={168} y={100} w={184} icon="front-door" title={t("Front Door")} sub={t("Azure · routes by path")} />
    <Zone x={376} y={16} w={300} h={204} label={t("Google Cloud")} logo="google-cloud" />
    <Zone x={388} y={48} w={276} h={160} label={t("GKE · /login /profile /chat")} tone="cluster" logo="gke" />
    <Card x={400} y={86} w={252} icon="spring" title={t("Login and profile")} sub={t("Spring Boot · MySQL")} />
    <Card x={400} y={146} w={252} icon="spring" title={t("Group chat")} sub={t("Spring Boot · Redis")} />
    <Zone x={376} y={244} w={300} h={148} label={t("Microsoft Azure")} logo="azure" />
    <Zone x={388} y={276} w={276} h={104} label={t("AKS · /login /profile")} tone="cluster" logo="aks" />
    <Card x={400} y={314} w={252} icon="spring" title={t("Login and profile")} sub={t("Spring Boot · MySQL")} />
    <Card x={694} y={206} w={150} icon="github-actions" title={t("GitHub Actions")} sub={t("Build, push, deploy")} />
    <Flow p={[[144, 126], [168, 126]]} />
    <Flow p={[[352, 126], [388, 126]]} />
    <Flow p={[[260, 152], [260, 340], [388, 340]]} />
    <Flow p={[[769, 206], [769, 140], [676, 140]]} dashed />
    <Flow p={[[769, 258], [769, 340], [676, 340]]} dashed />
    <Label x={686} y={132}>{t("helm upgrade")}</Label>
    <Label x={686} y={332}>{t("helm upgrade")}</Label>
  </> },
  pagerank: { h: 300, alt: t("On AWS, Spark on an EMR cluster reads the follow graph from Amazon S3, builds an adjacency table once, runs 10 PageRank iterations and writes the results to HDFS."), draw: <>
    <Zone x={16} y={16} w={828} h={268} label={t("AWS")} logo="aws-cloud" />
    <Card x={36} y={150} w={176} icon="s3" title={t("Amazon S3")} sub={t("565M follow links")} />
    <Zone x={236} y={52} w={592} h={216} label={t("EMR cluster · 5 × r5.xlarge · 10 executors × 2 cores")} tone="system" logo="emr" />
    <Card x={256} y={150} w={168} icon="spark" title={t("Adjacency table")} sub={t("One row per user")} />
    <Card x={456} y={150} w={200} icon="spark" title={t("PageRank + topics")} sub={t("10 iterations · 1 join each")} />
    <Card x={688} y={150} w={124} icon="hdfs" title={t("HDFS")} sub={t("Results")} />
    <Flow p={[[212, 176], [256, 176]]} />
    <Flow p={[[424, 176], [456, 176]]} />
    <Flow p={[[656, 176], [688, 176]]} />
    <Flow p={[[600, 150], [600, 116], [512, 116], [512, 150]]} />
    <Label x={540} y={108}>{t("× 10")}</Label>
  </> },
  databases: { h: 300, alt: t("A Java program on the left uses three managed databases on Azure: Azure Database for MySQL, Azure Cosmos DB for MongoDB, and Azure Cache for Redis. A note lists the three steps of the Redis lock."), draw: <>
    <Card x={16} y={124} w={164} icon="java" title={t("Java program")} sub={t("Reserve · check out")} />
    <Zone x={212} y={16} w={632} h={268} label={t("Microsoft Azure · made with Terraform")} logo="azure" />
    <Card x={268} y={56} w={236} icon="azure-mysql" title={t("Database for MySQL")} sub={t("Hibernate mapping")} />
    <Card x={268} y={124} w={236} icon="cosmos-db" title={t("Cosmos DB for MongoDB")} sub={t("Document queries")} />
    <Card x={268} y={192} w={236} icon="azure-redis" title={t("Cache for Redis")} sub={t("Lock with an owner ID")} />
    <Note x={536} y={168} w={292} lines={[t("1  SET lock owner NX EX ttl"), t("2  Change the record"), t("3  WATCH · GET · MULTI · DEL · EXEC")]} />
    <Flow p={[[180, 150], [236, 150], [236, 82], [268, 82]]} />
    <Flow p={[[180, 150], [268, 150]]} />
    <Flow p={[[180, 150], [236, 150], [236, 218], [268, 218]]} />
    <Flow p={[[504, 218], [536, 218]]} dashed />
  </> },
  social: { h: 312, alt: t("Users call a Java timeline service, which keeps a cache for large accounts. The service reads three databases on Azure: MySQL for logins, Neo4j on a virtual machine for followers, and Cosmos DB for MongoDB for comments."), draw: <>
    <Card x={16} y={128} w={112} icon="users" title={t("Users")} sub={t("Browser")} />
    <Card x={152} y={128} w={196} icon="java" title={t("Timeline service")} sub={t("Up to 20 tries per query")} />
    <Card x={152} y={220} w={196} title={t("Cache")} sub={t("Users with 300+ followers")} dashed />
    <Zone x={380} y={16} w={464} h={280} label={t("Microsoft Azure · Terraform and Ansible")} logo="azure" />
    <Card x={420} y={60} w={260} icon="azure-mysql" title={t("Database for MySQL")} sub={t("Users and logins")} />
    <Card x={420} y={128} w={260} icon="neo4j" title={t("Neo4j on a virtual machine")} sub={t("Who follows whom")} />
    <Card x={420} y={196} w={260} icon="cosmos-db" title={t("Cosmos DB for MongoDB")} sub={t("Comments")} />
    <Flow p={[[128, 154], [152, 154]]} />
    <Flow p={[[250, 180], [250, 220]]} dashed />
    <Flow p={[[348, 154], [396, 154], [396, 86], [420, 86]]} />
    <Flow p={[[348, 154], [420, 154]]} />
    <Flow p={[[348, 154], [396, 154], [396, 222], [420, 222]]} />
  </> },
  stream: { h: 340, alt: t("On AWS, a producer on EC2 sends trace records to Kafka on an EMR cluster. A Flink job matches riders to drivers and writes matches to the match-stream topic. Flink writes checkpoints to HDFS. A note gives the recovery test result."), draw: <>
    <Zone x={16} y={16} w={828} h={308} label={t("AWS")} logo="aws-cloud" />
    <Card x={36} y={136} w={172} icon="ec2" title={t("Data producer")} sub={t("EC2 · trace file")} />
    <Zone x={232} y={52} w={596} h={256} label={t("EMR cluster · YARN")} tone="system" logo="emr" />
    <Card x={252} y={136} w={172} icon="kafka" title={t("Kafka")} sub={t("3 brokers · 3 topics")} />
    <Card x={452} y={136} w={172} icon="flink" title={t("Flink")} sub={t("Match by city block")} />
    <Card x={652} y={136} w={160} icon="kafka" title={t("Kafka")} sub={t("match-stream")} />
    <Card x={452} y={236} w={172} icon="hdfs" title={t("HDFS")} sub={t("Checkpoint every 10 s")} />
    <Note x={652} y={232} w={160} lines={[t("Recovery test"), t("From checkpoint 11"), t("Next match: 61 s")]} />
    <Flow p={[[208, 162], [252, 162]]} />
    <Flow p={[[424, 162], [452, 162]]} />
    <Flow p={[[624, 162], [652, 162]]} />
    <Flow p={[[538, 188], [538, 236]]} dashed />
    <Label x={548} y={216}>{t("RocksDB state")}</Label>
  </> },
  fares: { h: 420, alt: t("On Google Cloud, a user speaks or types to an App Engine app. The app uses Speech-to-Text, Natural Language, Maps Platform and Text-to-Speech. It gets fares from a Vertex AI endpoint and chat answers from Gemini with RAG Engine. Cloud Run Jobs train the model and store it in Cloud Storage."), draw: <>
    <Zone x={16} y={16} w={828} h={388} label={t("Google Cloud")} logo="google-cloud" />
    <Card x={36} y={56} w={124} icon="users" title={t("User")} sub={t("Voice or text")} />
    <Card x={188} y={56} w={184} icon="app-engine" title={t("App Engine")} sub={t("Fare app · chat agent")} />
    <Card x={424} y={56} w={220} icon="speech-to-text" title={t("Speech-to-Text")} sub={t("Speech to text")} />
    <Card x={424} y={116} w={220} icon="natural-language" title={t("Natural Language")} sub={t("Find the two places")} />
    <Card x={424} y={176} w={220} icon="maps" title={t("Maps Platform")} sub={t("Route and distance")} />
    <Card x={424} y={236} w={220} icon="text-to-speech" title={t("Text-to-Speech")} sub={t("Read the fare aloud")} />
    <Card x={36} y={328} w={180} icon="cloud-run" title={t("Cloud Run Jobs")} sub={t("Train XGBoost")} />
    <Card x={244} y={328} w={176} icon="cloud-storage" title={t("Cloud Storage")} sub={t("Model files")} />
    <Card x={448} y={328} w={188} icon="vertex-ai" title={t("Vertex AI")} sub={t("Fare model endpoint")} />
    <Card x={648} y={328} w={180} icon="vertex-ai" title={t("Gemini")} sub={t("Agent with RAG Engine")} />
    <Flow p={[[160, 82], [188, 82]]} />
    <Flow p={[[372, 82], [424, 82]]} />
    <Flow p={[[400, 82], [400, 142], [424, 142]]} />
    <Flow p={[[400, 82], [400, 202], [424, 202]]} />
    <Flow p={[[400, 82], [400, 262], [424, 262]]} />
    <Flow p={[[216, 354], [244, 354]]} />
    <Flow p={[[420, 354], [448, 354]]} />
    <Flow p={[[280, 108], [280, 300], [542, 300], [542, 328]]} />
    <Flow p={[[542, 300], [738, 300], [738, 328]]} />
    <Label x={552} y={318}>{t("fare")}</Label>
    <Label x={748} y={318}>{t("chat")}</Label>
  </> },
});

const svg = (kind: ArchKind, t: (text: string) => string) => {
  const { h, alt, draw } = diagrams(t)[kind];
  return <svg viewBox={`0 0 860 ${h}`} role="img" aria-label={alt}>{draw}</svg>;
};

// Service names stay English; descriptions are looked up in cloudDiagramZh.
export function CloudArchitecture({ kind }: { kind: ArchKind }) {
  return <div className="cloud-arch"><L en={svg(kind, text => text)} zh={svg(kind, text => cloudDiagramZh[text] ?? text)} /></div>;
}
