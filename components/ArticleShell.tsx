import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { getNextProject, type PortfolioProject, type PortfolioProjectSlug } from "@/data/portfolio-projects";
import { projectVisuals, projectScopeNotes, type StudyVisual } from "@/data/project-visuals";
import { projectArt } from "@/data/project-art";
import { projectMeta } from "@/data/project-meta";
import { kindsZh, projectsZh, uiZh as ui } from "@/data/projects-zh-TW";
import { L, LocaleProvider } from "./site/LocaleProvider";
import { ProjectLink } from "./site/ProjectTransition";
import { SiteChrome } from "./site/SiteChrome";
import { HandpickStudy } from "./HandpickStudy";
import { Compare } from "./Compare";
import { CityFigure } from "./CityFigure";
import { CloudArchitecture } from "./CloudArchitecture";
import { DiagramMotion } from "./DiagramMotion";
import { LoopVideo } from "./LoopVideo";
import { ProjectArtwork } from "./ProjectArtwork";
import { ProjectDiagram } from "./ProjectDiagram";
import { StudyImage } from "./StudyImage";
import { StudyToc } from "./StudyToc";

const sourceNote = { pending: <L en="Source publication pending" zh={ui.pending} />, private: <L en="Private repository" zh={ui.private} /> } as const;
const kind = (name: string) => <L en={name} zh={kindsZh[name]} />;

// Just enough Markdown for chapter notes: ### headings, "- " lists, **bold** and `code`.
const inline = (text: string): ReactNode[] => text.split(/(\*\*[^*]+\*\*|`[^`]+`)/).map((part, i) =>
  part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part.startsWith("`") ? <code key={i}>{part.slice(1, -1)}</code> : part);
const markdown = (blocks: readonly string[]) => blocks.map(block => block.startsWith("### ") ? <h3 key={block}>{inline(block.slice(4))}</h3>
  : block.startsWith("- ") ? <ul key={block}>{block.split("\n").map(item => <li key={item}>{inline(item.slice(2))}</li>)}</ul>
  : <p key={block}>{inline(block)}</p>);

// Flagship essays pair each chapter's prose directly with the visuals that prove its point.
const flagshipEssayVisuals: Partial<Record<PortfolioProjectSlug, readonly (readonly number[])[]>> = {
  "city-3d": [[0, 1], [2, 5, 3, 4], [6, 7, 8]],
  poreia: [[0], [1, 2], [3]],
  "tartan-tickets": [[0, 1], [2], []],
  splendor: [[2], [0, 1], []],
};

// Group consecutive non-wide visuals into 2-column pairs inside an essay section.
function groupEssayVisuals(indices: readonly number[], visuals: readonly StudyVisual[]) {
  const rows: { pair: boolean; items: number[] }[] = [];
  for (const idx of indices) {
    const isWide = !!visuals[idx]?.wide;
    const prev = rows[rows.length - 1];
    if (!isWide && prev && !prev.pair && !visuals[prev.items[0]]?.wide && prev.items.length === 1) {
      prev.pair = true;
      prev.items.push(idx);
    } else {
      rows.push({ pair: false, items: [idx] });
    }
  }
  return rows;
}

export function ArticleShell({ project }: { project: PortfolioProject }) {
  const slug = project.slug as PortfolioProjectSlug;
  const nextProject = getNextProject(slug);
  const art = projectArt[slug];
  const meta = projectMeta[slug];
  const zh = projectsZh[slug];
  const nextZh = projectsZh[nextProject.slug as PortfolioProjectSlug];
  const visuals = slug === "handpick" ? [] : projectVisuals[slug];
  // Two essay flavours: direct video-hero posts (MotionSense, Companion) and
  // flagship essays that keep their specimen cover + interface spread above inline chapters.
  const directPost = slug === "ppe-motion" || slug === "companion";
  const essayGroups = flagshipEssayVisuals[slug];
  const essay = directPost || !!essayGroups;

  const drawVisual = (visual: (typeof visuals)[number], titleZh?: string, captionZh?: string) =>
    visual.arch ? <CloudArchitecture kind={visual.arch} /> : visual.after && visual.capture ? <Compare before={visual.capture} after={visual.after} labels={["Before", "After"]} labelsZh={["之前", "之後"]} alt={visual.title} altZh={titleZh} width={1440} height={900} /> : visual.figure ? <CityFigure kind={visual.figure} /> : visual.video ? <LoopVideo className="study-video" src={visual.video} label={`${visual.title}. ${visual.caption}`} labelZh={titleZh && `${titleZh}。${captionZh}`} /> : visual.crop || visual.capture ? <StudyImage src={visual.capture ?? project.cover} alt={visual.capture ? visual.title : project.coverAlt} visual={visual} full={!!visual.capture} zh={titleZh ? { title: titleZh, caption: captionZh!, alt: visual.capture ? titleZh : zh.coverAlt } : undefined} /> : <ProjectDiagram kind={visual.diagram!} slug={slug} />;

  const toc = essayGroups
    ? project.chapters.map((chapter, index) => ({ id: `section-${index + 1}`, en: chapter.title, zh: zh.chapters[index]?.[0] }))
    : visuals.length > 1
      ? visuals.map((visual, index) => ({ id: `section-${index + 1}`, en: visual.title, zh: zh.visuals?.[index]?.[0] }))
      : null;

  // A project whose own site shows it best: a slim header, then the live page.
  if (project.embed) return <LocaleProvider><div className="article-root study-art-directed study-embed">
    <SiteChrome />
    <main className="article-scroll no-scrollbar"><article className="article-shell">
      <header className="study-embed-header">
        <Link className="study-back" href="/#work"><L en="← All projects" zh={ui.back} /></Link>
        <h1>{project.title}</h1>
        <p><L en={project.study?.title ?? project.headline} zh={zh.study?.title} /></p>
        <nav aria-label="Project links">
          <a href={project.demoUrl} target="_blank" rel="noreferrer"><L en="Open full page" zh="開啟完整頁面" /> ↗</a>
          <a href={project.sourceUrl} target="_blank" rel="noreferrer"><L en="Repository" zh="原始碼" /> ↗</a>
          <ProjectLink href={`/${nextProject.slug}`}><L en="Next" zh="下一個" />: {nextProject.title} →</ProjectLink>
        </nav>
      </header>
      <iframe src={project.demoUrl} title={`${project.title}, live`} />
    </article></main>
  </div></LocaleProvider>;

  // The interface capture leads when a still is all there is; a recording gets its own spread further down.
  const spread = art.screen && <figure className={art.screenVideo ? "study-screen-spread" : "study-hero study-screen-spread"}>
    {art.screenVideo
      ? <LoopVideo className="study-video" src={art.screenVideo} label={project.coverAlt} labelZh={zh.coverAlt} />
      : <StudyImage src={project.cover} alt={project.coverAlt} full visual={{ title: "The interface", caption: art.screen }} zh={{ title: "介面", caption: zh.screen ?? art.screen, alt: zh.coverAlt }} />}
    <figcaption><span>{art.screenVideo ? <L en="Interface recording" zh={ui.recording} /> : <L en="Interface capture" zh={ui.capture} />}</span><p><L en={inline(art.screen)} zh={zh.screen && inline(zh.screen)} /></p></figcaption>
  </figure>;

  return (
    <LocaleProvider><div className={`article-root study-art-directed study-${slug} study-layout-${art.layout}${essay ? " study-post-page" : ""}`} style={{ "--project-accent": art.accent, "--study-paper": art.paper, "--study-ink": art.ink, "--study-contrast": art.contrast } as CSSProperties}>
      <SiteChrome />
      <DiagramMotion />
      {toc && <StudyToc items={toc} />}
      <main className="article-scroll no-scrollbar">
        <article className="article-shell">
          <header className="study-header">
            <Link className="study-back" href="/#work"><L en="← All projects" zh={ui.back} /></Link>
            <h1>{project.study ? <L en={project.study.title} zh={zh.study?.title} /> : project.title}</h1>
            <p className="study-context">{project.study && `${project.title} · `}<L en={project.context} zh={zh.context} /> · {meta.years}</p>
            {slug === "handpick" && <div className="handpick-intro">
              <p><L en={project.summary} zh={zh.summary} /></p>
              <a href={project.demoUrl} target="_blank" rel="noreferrer"><L en="View on the App Store ↗" zh={ui.appStore} /></a>
            </div>}
          </header>
          {project.problem && <section className="study-finding study-problem" aria-labelledby="study-problem">
            <h2 id="study-problem"><L en="The problem" zh={ui.problem} /></h2>
            <p><L en={project.problem.statement} zh={zh.problem?.statement} /></p>
            <dl>{project.problem.figures.map((figure, i) => <div key={figure.label}><dt><L en={figure.label} zh={zh.problem?.figures[i]} /></dt><dd>{figure.value}</dd></div>)}</dl>
          </section>}
          {slug === "handpick" ? <HandpickStudy /> : <>
            {directPost && art.screenVideo ? <figure className="study-hero">
              <div className="study-hero-stage"><LoopVideo className="study-video" src={art.screenVideo} label={art.screen} labelZh={zh.screen} /></div>
              <figcaption><span><L en={art.screen} zh={zh.screen} /></span></figcaption>
            </figure> : art.screen && !art.screenVideo ? spread : <figure className="study-hero">
              <div className="study-hero-stage"><ProjectArtwork slug={slug} alt={project.coverAlt} altZh={zh.coverAlt} /></div>
              <figcaption><span><L en={meta.specimen} zh={zh.specimen} /></span><span><L en="Product preview" zh={ui.preview} /></span></figcaption>
            </figure>}
            <section className="study-intro" aria-label="About this project">
              <p><L en={inline(project.summary)} zh={inline(zh.summary)} /></p>
              {projectScopeNotes[slug] && <p className="study-scope"><L en={inline(projectScopeNotes[slug])} zh={zh.scope && inline(zh.scope)} /></p>}
              {project.demoUrl && <a className="study-source" href={project.demoUrl} target="_blank" rel="noreferrer"><L en="Open live demo" zh={ui.liveDemo} /> <span aria-hidden="true">↗</span></a>}
              {project.sourceStatus ? <span className="study-source project-source-pending">{sourceNote[project.sourceStatus]}</span> : <a className="study-source" href={project.sourceUrl} target="_blank" rel="noreferrer"><L en="View repository" zh={ui.repository} /> <span aria-hidden="true">↗</span></a>}
            </section>

            {project.study && <section className="study-finding" aria-label="Main result">
              <p><L en={project.study.finding} zh={zh.study?.finding} /></p>
              <dl>{project.study.figures.map((figure, i) => <div key={figure.label}><dt><L en={figure.label} zh={zh.study?.figures[i]} /></dt><dd>{figure.value}</dd></div>)}</dl>
            </section>}

            {directPost ? <div className="study-post">
              {visuals.map((visual, index) => {
                const [titleZh, captionZh] = zh.visuals?.[index] ?? [];
                return <section className="study-post-section" key={visual.title} id={`section-${index + 1}`} aria-labelledby={`detail-${index}`}>
                  <h2 id={`detail-${index}`}><L en={visual.title} zh={titleZh} /></h2>
                  <div className="study-chapter-text"><L en={markdown(project.chapters[index].body)} zh={zh.chapters[index] && markdown(zh.chapters[index][1])} /></div>
                  <figure className="study-visual">{drawVisual(visual, titleZh, captionZh)}<figcaption><L en={inline(visual.caption)} zh={captionZh && inline(captionZh)} /></figcaption></figure>
                </section>;
              })}
            </div> : essayGroups ? <div className="study-post study-essay">
              {art.screenVideo && spread}
              {project.chapters.map((chapter, index) => {
                const visualIndices = essayGroups[index] ?? [];
                const rows = groupEssayVisuals(visualIndices, visuals);
                return <section className="study-post-section" key={chapter.eyebrow} id={`section-${index + 1}`} aria-labelledby={`detail-${index}`}>
                  <h2 id={`detail-${index}`}><L en={inline(chapter.title)} zh={zh.chapters[index] && inline(zh.chapters[index][0])} /></h2>
                  <div className="study-chapter-text"><L en={markdown(chapter.body)} zh={zh.chapters[index] && markdown(zh.chapters[index][1])} /></div>
                  {rows.map((row, rowIdx) => {
                    const renderFig = (vIdx: number) => {
                      const visual = visuals[vIdx];
                      const [titleZh, captionZh] = zh.visuals?.[vIdx] ?? [];
                      return <figure className="study-visual" key={visual.title}>
                        {drawVisual(visual, titleZh, captionZh)}
                        <figcaption>
                          <strong className="study-figure-title"><L en={inline(visual.title)} zh={titleZh && inline(titleZh)} /></strong>
                          <span><L en={inline(visual.caption)} zh={captionZh && inline(captionZh)} /></span>
                        </figcaption>
                      </figure>;
                    };
                    return row.pair
                      ? <div className="study-post-pair" key={`row-${rowIdx}`}>{row.items.map(renderFig)}</div>
                      : renderFig(row.items[0]);
                  })}
                </section>;
              })}
            </div> : <div className="study-gallery">
              {art.screenVideo && spread}
              {projectVisuals[slug].map((visual, index) => {
                const [titleZh, captionZh] = zh.visuals?.[index] ?? [];
                return <section className={`study-chapter study-panel-${index + 1}${visual.wide ? " study-chapter-wide" : ""}${visual.crop || visual.capture || visual.video || visual.figure ? " study-panel-capture" : " study-panel-diagram"}`} key={visual.title} id={`section-${index + 1}`} aria-labelledby={`detail-${index}`}>
                  <figure className="study-visual">
                    {drawVisual(visual, titleZh, captionZh)}
                    <figcaption><span className="study-panel-number" aria-hidden="true">0{index + 1}</span><div><h2 id={`detail-${index}`}><L en={inline(visual.title)} zh={titleZh && inline(titleZh)} /></h2><p><L en={inline(visual.caption)} zh={captionZh && inline(captionZh)} /></p></div></figcaption>
                  </figure>
                  {visual.arch && <div className="study-chapter-text"><L en={markdown(project.chapters[index].body)} zh={zh.chapters[index] && markdown(zh.chapters[index][1])} /></div>}
                </section>;
              })}
            </div>}
          </>}

          {project.value && <section className="study-value" aria-labelledby="study-value">
            <h2 id="study-value"><L en={`The case for ${project.title}`} zh={ui.value} /></h2>
            <ol>{project.value.map((point, i) => <li key={point.title}><h3><L en={point.title} zh={zh.value?.[i]?.[0]} /></h3><p><L en={point.body} zh={zh.value?.[i]?.[1]} /></p></li>)}</ol>
          </section>}

          {slug !== "cloud" && !essay && <details className="study-notes"><summary><L en="Implementation notes" zh={ui.notes} /></summary><div>{project.chapters.map((chapter, i) => <section key={chapter.eyebrow}><h2><L en={inline(chapter.title)} zh={zh.chapters[i] && inline(zh.chapters[i][0])} /></h2><L en={chapter.body.map(paragraph => <p key={paragraph}>{inline(paragraph)}</p>)} zh={zh.chapters[i]?.[1].map(paragraph => <p key={paragraph}>{inline(paragraph)}</p>)} /></section>)}</div></details>}

          {project.evidence && !project.sourceStatus ? <nav className="study-evidence" aria-label="Project code and notes"><span><L en="Code & notes" zh={ui.evidence} /></span>{project.evidence.map((item, i) => <a key={item.href} href={item.href} target="_blank" rel="noreferrer"><L en={item.label} zh={zh.evidence?.[i]} /> ↗</a>)}</nav> : null}

          <dl className="study-meta">
            <div><dt><L en="Years" zh={ui.years} /></dt><dd>{meta.years}</dd></div>
            <div><dt><L en="Type" zh={ui.type} /></dt><dd>{kind(meta.kind)}</dd></div>
            <div><dt><L en="Context" zh={ui.context} /></dt><dd><L en={project.context} zh={zh.context} /></dd></div>
            <div className="study-meta-wide"><dt><L en="Stack" zh={ui.stack} /></dt><dd>{project.stack.join(", ")}</dd></div>
            <div className="study-meta-wide"><dt><L en="Links" zh={ui.links} /></dt><dd>{project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer">{slug === "handpick" ? "App Store" : <L en="Live demo" zh={ui.demo} />} ↗</a>}{project.sourceStatus ? sourceNote[project.sourceStatus] : <a href={project.sourceUrl} target="_blank" rel="noreferrer"><L en="Repository" zh={ui.repo} /> ↗</a>}<Link href="/#work"><L en="All work" zh={ui.allWork} /></Link><Link href="/#contact"><L en="Contact" zh={ui.contact} /></Link></dd></div>
          </dl>

          <footer className="study-next"><ProjectLink href={`/${nextProject.slug}`}><div className="study-next-thumb"><ProjectArtwork slug={nextProject.slug} alt={nextProject.coverAlt} altZh={nextZh.coverAlt} /></div><div><span><L en="Next project" zh={ui.next} /></span><strong>{nextProject.title}</strong><small>{kind(projectMeta[nextProject.slug as PortfolioProjectSlug].kind)} · {projectMeta[nextProject.slug as PortfolioProjectSlug].years}</small></div><span aria-hidden="true">↗</span></ProjectLink></footer>
        </article>
      </main>
    </div></LocaleProvider>
  );
}
