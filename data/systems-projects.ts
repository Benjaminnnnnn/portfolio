import type { PortfolioProject } from "./portfolio-projects";

const source = "https://github.com/Benjaminnnnnn";

export const systemsProjects = {
  cloud: {
    slug: "cloud",
    title: "Cloud Computing",
    category: "Cloud infrastructure",
    context: "CMU 15-319 Cloud Computing",
    headline: "Seven cloud systems, and the failure modes that shaped each one.",
    summary:
      "Seven end-to-end systems built and graded on live AWS, Google Cloud, and Azure infrastructure for CMU 15-319. Rather than treating cloud services as checkboxes, each project forced a concrete systems trade-off: why CPU scaling blew an instance-hour budget, how to release a Redis lock safely without Lua, how to survive 50% injected database failures, and where a Flink cluster actually saturates.",
    cover: "/project-media/cloud.webp",
    coverAlt: "The title “Seven systems on AWS, Google Cloud and Azure” above the icons of the cloud services that the projects used.",
    coverCaption: "Service icons from the AWS, Google Cloud and Azure architecture icon sets.",
    accent: "#16707f",
    stack: ["AWS", "Google Cloud", "Azure", "Terraform", "Kubernetes", "Helm", "Spark", "Kafka", "Flink", "Redis", "Java", "Scala", "Python"],
    sourceUrl: `${source}/15-319-Cloud-Computing`,
    sourceStatus: "private",
    metrics: [
      { value: "564,768,812", label: "follow edges ranked by PageRank on Spark" },
      { value: "61 s", label: "from a killed Flink job to its next ride match" },
      { value: "3 clouds", label: "live infrastructure across AWS, GCP, and Azure" },
    ],
    // Cloud's chapter bodies are Markdown blocks (### headings, - lists, **bold**, `code`).
    chapters: [
      {
        eyebrow: "01 / Autoscaling",
        title: "Autoscaling on AWS",
        body: [
          "### The trap",
          "- I provisioned an **Application Load Balancer**, **EC2** Auto Scaling group (1 to 2 `m5.large` servers), and **CloudWatch** alarms first in Python (`boto3`), then rebuilt the whole stack in **Terraform**.",
          "- Standard CPU alarms failed completely: even at peak test load, one `m5.large` stayed under 12% CPU. Worse, the grader billed any newly launched server back to the start of the test window, so warm-up traffic triggered early scale-out and burned **99 instance hours**.",
          "### The fix",
          "- I switched scaling alarms from CPU to **request count per target**: scale out above **1,000 requests/min** per server and scale back below **900**.",
          "- Adding an **1,800-second** cooldown after scale-in stopped thrashing and kept the run inside the instance-hour budget.",
        ],
      },
      {
        eyebrow: "02 / Containers",
        title: "Containers on Google Cloud and Azure",
        body: [
          "### One chart, two clouds",
          "- Three **Spring Boot** microservices (login, profile, group chat) run in **Docker** alongside **MySQL** and **Redis**, fronted by an **Ingress** and scaled via **HorizontalPodAutoscaler**.",
          "- Instead of duplicating manifests, I parameterized a single **Helm** chart for both **GKE** and **AKS**, isolating provider-specific settings in `values-gcp.yaml` and `values-azure.yaml`.",
          "### Routing and delivery",
          "- **Azure Front Door** sits in front of both clusters, load-balancing `/login` and `/profile` across GKE and AKS while pinning `/chat` to GKE.",
          "- A **GitHub Actions** pipeline builds images, pushes to both **Google Artifact Registry** and **Azure Container Registry**, and runs `helm upgrade` on each cluster.",
        ],
      },
      {
        eyebrow: "03 / Spark",
        title: "PageRank with Spark",
        body: [
          "### Scaling to 565 million edges",
          "- Running on a five-node `r5.xlarge` **Amazon EMR** cluster against **Amazon S3**, the job ranks **1,006,458 users** connected by **564,768,812 follow links**.",
          "- I built the user adjacency table once up front so each of the **10 iterations** required only a single join, redistributing dangling-node rank evenly while preserving zero-follower accounts.",
          "### Finding the hidden bottleneck",
          "- Grouping before summing reduced each check from 565 million edge rows down to 1 million user rows. I also noticed the starter config only launched 9 executors, leaving cores idle; switching to **10 executors × 2 cores** saturated all **20 cores**.",
          "- The same iterative loop propagated topic recommendations across 10 hops, emitting candidates only for topics a user actually followed.",
        ],
      },
      {
        eyebrow: "04 / Databases",
        title: "Databases and a Redis lock",
        body: [
          "### Multi-store coordination on Azure",
          "- Provisioned **Azure Database for MySQL**, **Azure Cosmos DB for MongoDB**, and **Azure Cache for Redis** via **Terraform**, wiring Hibernate for relational access and direct queries for MongoDB.",
          "- Concurrent reservations and checkouts acquire a distributed lock using `SET lock owner NX EX ttl` so two clients never mutate the same record simultaneously.",
          "### Safe release without Lua",
          "- If a holder stalls past the TTL, another client legitimately takes the lock; blindly calling `DEL` would delete someone else's lock.",
          "- Because the assignment prohibited Lua scripts, I used optimistic locking (`WATCH`, `GET`, `MULTI`, `DEL`, `EXEC`) so a client only deletes the key if it still owns the token.",
        ],
      },
      {
        eyebrow: "05 / Social network",
        title: "A social network on three databases",
        body: [
          "### Polyglot persistence",
          "- **Terraform** stood up the Azure footprint and **Ansible** installed **Neo4j** on a VM. Logins lived in **MySQL**, the follow graph in **Neo4j**, and comments in **MongoDB**, stitched together per request by the timeline service.",
          "### Surviving 50% injected failures",
          "- During evaluation, the grader intentionally failed half of all database queries. Retrying each query up to **20 times** immediately dropped the probability of a user-visible failure to roughly **1 in 1 million**.",
          "- Caching timelines for accounts with more than **300 followers** (up to the largest 3,300-follower account) kept fan-out latency under control.",
        ],
      },
      {
        eyebrow: "06 / Stream processing",
        title: "Ride matching with Kafka and Flink",
        body: [
          "### Throughput and checkpoint recovery",
          "- Three **Kafka** brokers on **EMR** carried driver locations, ride events, and payments across **25, 34, and 17 partitions** (sized from peak trace rate at 500 records/s per partition plus 25% burst headroom). **Flink** keyed the stream by city block, tracked open drivers in `MapState`, and matched each rider to the top-scoring driver.",
          "- Flink checkpointed **RocksDB** state to **HDFS** every 10 seconds (3.6 s median at 20,000 records/s). When the grader killed the job mid-stream, it restarted from checkpoint 11 and produced its next match **61 seconds** later.",
          "### Diagnosing the lag limit",
          "- Even with healthy checkpoints, median consumer lag climbed to **448,905 messages** (far above the 30,000 guideline) before draining to zero 10 seconds after the producer stopped.",
          "- Profiling pinned it to hardware saturation: two of four matching tasks ran at 95–100% CPU on 2-vCPU `m4.large` nodes, and YARN memory capped the cluster at five TaskManagers.",
        ],
      },
      {
        eyebrow: "07 / Machine learning",
        title: "Taxi fares with machine learning",
        body: [
          "### Training and serving on GCP",
          "- Engineered trip features from New York taxi data, ran hyperparameter sweeps for **XGBoost** on **Cloud Run Jobs** writing artifacts to **Cloud Storage**, and deployed the winning model behind a **Vertex AI** endpoint.",
          "### Voice pipeline and LangGraph agent",
          "- Built an **App Engine** voice workflow chaining **Speech-to-Text**, **Natural Language API** (extracting origin and destination), **Google Maps** routing, Vertex AI fare prediction, and **Text-to-Speech**.",
          "- Extended the service with a **LangGraph + Gemini** chat agent that routes between live fare prediction and a **RAG** corpus of New York landmarks and events.",
        ],
      },
    ],
  },
  "simple-db": {
    slug: "simple-db",
    title: "SimpleDB",
    category: "Database internals",
    context: "UW database internals coursework · Java",
    headline: "Follow a SQL query down to 4 KiB pages and a deadlock graph.",
    summary:
      "A Java relational database engine built inside a course teaching framework, implementing query operators, a 4 KiB `BufferPool` cache, per-page read/write locks, and commit/abort transaction recovery. Building the lock manager myself turned ACID transactions from textbook acronyms into concrete wait-for graphs and dirty-page flushes.",
    cover: "/project-media/simple-db.svg",
    coverAlt: "Database diagram showing a query passing through operators and a buffer pool to disk pages.",
    coverCaption: "Conceptual map of the database components, drawn for this case study.",
    accent: "#466044",
    stack: ["Java", "Page storage", "Query operators", "Concurrency control", "JUnit"],
    sourceUrl: `${source}/simple-db`,
    metrics: [
      { value: "4 KiB", label: "default page size cached in BufferPool" },
      { value: "BFS", label: "cycle detection on the transaction wait-for graph" },
      { value: "Java", label: "storage, locking, and query operators" },
    ],
    chapters: [
      {
        eyebrow: "01 / Buffer pool",
        title: "Every query operator funnels through `getPage()`.",
        body: [
          "`BufferPool` backs all table access with a `ConcurrentHashMap` of cached 4 KiB pages. When an operator requests a page with a transaction ID and permission mode, `getPage` acquires the appropriate lock first, returns the cached page on a hit, or evicts a page to make room before reading from the heap file on disk.",
        ],
      },
      {
        eyebrow: "02 / Locking and deadlock detection",
        title: "Detect cycles before a thread sleeps forever.",
        body: [
          "I wrote a dedicated `LockerManager` tracking three structures: per-page `RWLock`s, the pages held by each transaction, and a live wait-for dependency graph (`depGraph`). Before blocking on an incompatible read or write lock, `acquireLock` inserts the waiting edge and runs a breadth-first search (`hasDeadLock`).",
          "If a cycle appears, the requesting transaction cleans up its edge and throws `TransactionAbortedException` immediately instead of stalling the pool. On commit, dirty pages flush to disk; on abort, modified pages are reloaded from disk; both paths then release all locks held by the transaction.",
        ],
      },
      {
        eyebrow: "03 / Coursework scope",
        title: "Clear attribution to the teaching framework.",
        body: [
          "SimpleDB builds on the course starter framework and JUnit test suite covering operators, buffer eviction, writes, and deadlocks. I have not rerun the old JUnit suite for this portfolio update, so no pass count or throughput benchmark is attached.",
        ],
      },
    ],
    evidence: [
      { label: "BufferPool implementation", href: `${source}/simple-db/blob/main/src/java/simpledb/BufferPool.java` },
      { label: "LockerManager deadlock detection", href: `${source}/simple-db/blob/main/src/java/simpledb/LockerManager.java` },
      { label: "Repository and course tests", href: `${source}/simple-db` },
    ],
  },
  "petclinic-devops": {
    slug: "petclinic-devops",
    title: "PetClinic / DevOps",
    category: "Build and deployment",
    context: "CMU 17-636 DevOps · Spring PetClinic extension",
    headline: "Jenkins was up. Builds were still failing.",
    summary:
      "For CMU 17-636, I took the open-source Spring PetClinic app and built the full DevSecOps delivery pipeline around it: a containerized CI/security stack (Jenkins with JCasC, SonarQube, OWASP ZAP, Prometheus, Grafana) deploying across an environment boundary to a separate host Vagrant VM via Ansible.",
    cover: "/project-media/petclinic-devops.svg",
    coverAlt: "Delivery pipeline connecting a build, quality checks, VM deployment, and monitoring.",
    coverCaption: "Diagram of the workflow documented in the repository's setup guide.",
    accent: "#3e64b6",
    stack: ["Jenkins", "Ansible", "Vagrant", "Docker", "SonarQube", "OWASP ZAP", "Prometheus", "Grafana"],
    sourceUrl: `${source}/spring-petclinic`,
    metrics: [
      { value: "9 stages", label: "automated in the Jenkinsfile from checkout to VM verify" },
      { value: "90.3%", label: "JaCoCo coverage passing the SonarQube quality gate" },
      { value: "2 envs", label: "dev-container CI stack deploying to a host Vagrant VM" },
    ],
    chapters: [
      {
        eyebrow: "01 / Crossing the environment boundary",
        title: "Build inside a dev container, deploy to a separate host VM.",
        body: [
          "The Spring PetClinic application itself is upstream open-source code; my work was the delivery, security, and operations layer. Rather than deploying back into Docker on the same bridge network, the setup intentionally splits two environments: `vagrant up` boots an Ubuntu target VM on the host (with VMware Fusion instructions for Apple Silicon Macs), creates a `deployer` user, and generates SSH keys in `.jenkins-ssh/`.",
          "Inside the VS Code dev container, `./setup.sh` brings up PostgreSQL, SonarQube, Jenkins (pre-wired via Configuration as Code so there is no manual setup wizard), Prometheus, Grafana, and OWASP ZAP, then triggers the first build automatically.",
        ],
      },
      {
        eyebrow: "02 / Static gates vs. live security testing",
        title: "Catch code issues statically, then hit the running JAR.",
        body: [
          "The nine-stage `Jenkinsfile` compiles the JAR, runs JUnit with JaCoCo coverage, submits to SonarQube (passing at 90.3% coverage and 10 code smells), and builds a container image.",
          "Because static analysis cannot catch runtime HTTP or header flaws, the pipeline boots the built JAR on port 8082, waits for `/actuator/health`, runs an automated OWASP ZAP dynamic scan against the live target, and only then hands the artifact to Ansible to deploy and verify on the Vagrant VM.",
        ],
      },
      {
        eyebrow: "03 / Observability lesson",
        title: "Watch pipeline outcomes, not just server uptime.",
        body: [
          "Wiring Prometheus metrics into Grafana made an immediate operational point visible: the snapshot shows Jenkins healthy and online even though two builds failed and one aborted in the previous 24 hours. Monitoring host availability alone would have reported everything green while releases stayed broken. All configs, scripts, and archived run captures live in the repository; no live production host is currently running.",
        ],
      },
    ],
    evidence: [
      { label: "Setup guide and environment split", href: `${source}/spring-petclinic/blob/main/setup.md` },
      { label: "Nine-stage Jenkinsfile", href: `${source}/spring-petclinic/blob/main/Jenkinsfile` },
    ],
  },
} as const satisfies Record<string, PortfolioProject>;
