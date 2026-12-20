import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { getNextProject, type PortfolioProject, type PortfolioProjectSlug } from "@/data/portfolio-projects";
import { projectVisuals, projectScopeNotes } from "@/data/project-visuals";
import { projectArt } from "@/data/project-art";
import { projectMeta } from "@/data/project-meta";
import { kindsZh, projectsZh, uiZh as ui } from "@/data/projects-zh-TW";
import { L, LocaleProvider } from "./site/LocaleProvider";
import { ProjectLink } from "./site/ProjectTransition";
import { SiteChrome } from "./site/SiteChrome";
import { HandpickStudy } from "./HandpickStudy";
import { MotionSense } from "./MotionSense";
import { Compare } from "./Compare";
import { CityFigure } from "./CityFigure";
import { CloudArchitecture } from "./CloudArchitecture";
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

export function ArticleShell({ project }: { project: PortfolioProject }) {
  const slug = project.slug as PortfolioProjectSlug;
  const nextProject = getNextProject(slug);
  const art = projectArt[slug];
  const meta = projectMeta[slug];
  const zh = projectsZh[slug];
  const nextZh = projectsZh[nextProject.slug as PortfolioProjectSlug];
  // Long case studies get a side list of their sections.
  const visuals = slug === "handpick" || slug === "ppe-motion" ? [] : projectVisuals[slug];
  const toc = visuals.length >= 5 ? visuals.map((visual, index) => ({ id: `section-${index + 1}`, en: visual.title, zh: zh.visuals?.[index]?.[0] })) : null;
  return (
    <LocaleProvider><div className={`article-root study-art-directed study-${slug} study-layout-${art.layout}`} style={{ "--project-accent": art.accent, "--study-paper": art.paper, "--study-ink": art.ink, "--study-contrast": art.contrast } as CSSProperties}>
      <SiteChrome />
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
          {slug === "handpick" ? <HandpickStudy /> : slug === "ppe-motion" ? <>
            <MotionSense />
            <section className="study-intro" aria-label="About MotionSense">
              <p><L en={project.summary} zh={zh.summary} /></p>
              <p className="study-scope"><L en="A faster squat can finish while another is still in progress. Switch to Actual time to see the gap. Normalized playback lines up each repetition from start to finish so you can compare knee flexion at the same percentage of the movement." zh={ui.motionScope} /></p>
            </section>
          </> : <>
            <figure className="study-hero">
              <div className="study-hero-stage specimen-host"><ProjectArtwork slug={slug} alt={project.coverAlt} altZh={zh.coverAlt} /></div>
              <figcaption><span><L en={meta.specimen} zh={zh.specimen} /></span><span><L en="Product preview" zh={ui.preview} /></span></figcaption>
            </figure>
            <section className="study-intro" aria-label="About this project">
              <p><L en={project.summary} zh={zh.summary} /></p>
              {projectScopeNotes[slug] && <p className="study-scope"><L en={projectScopeNotes[slug]} zh={zh.scope} /></p>}
              {project.demoUrl && <a className="study-source" href={project.demoUrl} target="_blank" rel="noreferrer"><L en="Open live demo" zh={ui.liveDemo} /> <span aria-hidden="true">↗</span></a>}
              {project.sourceStatus ? <span className="study-source project-source-pending">{sourceNote[project.sourceStatus]}</span> : <a className="study-source" href={project.sourceUrl} target="_blank" rel="noreferrer"><L en="View repository" zh={ui.repository} /> <span aria-hidden="true">↗</span></a>}
            </section>

            {project.study && <section className="study-finding" aria-label="Main result">
              <p><L en={project.study.finding} zh={zh.study?.finding} /></p>
              <dl>{project.study.figures.map((figure, i) => <div key={figure.label}><dt><L en={figure.label} zh={zh.study?.figures[i]} /></dt><dd>{figure.value}</dd></div>)}</dl>
            </section>}

            <div className="study-gallery">
              {art.screen && <figure className="study-screen-spread">
                {art.screenVideo
                  ? <LoopVideo className="study-video" src={art.screenVideo} label={project.coverAlt} labelZh={zh.coverAlt} />
                  : <StudyImage src={project.cover} alt={project.coverAlt} full visual={{ title: "The interface", caption: art.screen }} zh={{ title: "介面", caption: zh.screen ?? art.screen, alt: zh.coverAlt }} />}
                <figcaption><span>{art.screenVideo ? <L en="Interface recording" zh={ui.recording} /> : <L en="Interface capture" zh={ui.capture} />}</span><p><L en={art.screen} zh={zh.screen} /></p></figcaption>
              </figure>}
              {projectVisuals[slug].map((visual, index) => {
                const [titleZh, captionZh] = zh.visuals?.[index] ?? [];
                return <section className={`study-chapter study-panel-${index + 1}${visual.wide ? " study-chapter-wide" : ""}${visual.crop || visual.capture || visual.video || visual.figure ? " study-panel-capture" : " study-panel-diagram"}`} key={visual.title} id={`section-${index + 1}`} aria-labelledby={`detail-${index}`}>
                  <figure className="study-visual">
                    {visual.arch ? <CloudArchitecture kind={visual.arch} /> : visual.after && visual.capture ? <Compare before={visual.capture} after={visual.after} labels={["Before", "After"]} labelsZh={["之前", "之後"]} alt={visual.title} altZh={titleZh} width={1440} height={900} /> : visual.figure ? <CityFigure kind={visual.figure} /> : visual.video ? <LoopVideo className="study-video" src={visual.video} label={`${visual.title}. ${visual.caption}`} labelZh={titleZh && `${titleZh}。${captionZh}`} /> : visual.crop || visual.capture ? <StudyImage src={visual.capture ?? project.cover} alt={visual.capture ? visual.title : project.coverAlt} visual={visual} full={!!visual.capture} zh={titleZh ? { title: titleZh, caption: captionZh!, alt: visual.capture ? titleZh : zh.coverAlt } : undefined} /> : <ProjectDiagram kind={visual.diagram!} slug={slug} />}
                    <figcaption><span className="study-panel-number" aria-hidden="true">0{index + 1}</span><div><h2 id={`detail-${index}`}><L en={visual.title} zh={titleZh} /></h2><p><L en={visual.caption} zh={captionZh} /></p></div></figcaption>
                  </figure>
                  {visual.arch && <div className="study-chapter-text"><L en={markdown(project.chapters[index].body)} zh={zh.chapters[index] && markdown(zh.chapters[index][1])} /></div>}
                </section>;
              })}
            </div>
          </>}

          {slug !== "cloud" && <details className="study-notes"><summary><L en="Implementation notes" zh={ui.notes} /></summary><div>{project.chapters.map((chapter, i) => <section key={chapter.eyebrow}><h2><L en={chapter.title} zh={zh.chapters[i]?.[0]} /></h2><L en={chapter.body.map(paragraph => <p key={paragraph}>{paragraph}</p>)} zh={zh.chapters[i]?.[1].map(paragraph => <p key={paragraph}>{paragraph}</p>)} /></section>)}</div></details>}

          {project.evidence && !project.sourceStatus ? <nav className="study-evidence" aria-label="Project code and notes"><span><L en="Code & notes" zh={ui.evidence} /></span>{project.evidence.map((item, i) => <a key={item.href} href={item.href} target="_blank" rel="noreferrer"><L en={item.label} zh={zh.evidence?.[i]} /> ↗</a>)}</nav> : null}

          <dl className="study-meta">
            <div><dt><L en="Years" zh={ui.years} /></dt><dd>{meta.years}</dd></div>
            <div><dt><L en="Type" zh={ui.type} /></dt><dd>{kind(meta.kind)}</dd></div>
            <div><dt><L en="Context" zh={ui.context} /></dt><dd><L en={project.context} zh={zh.context} /></dd></div>
            <div className="study-meta-wide"><dt><L en="Stack" zh={ui.stack} /></dt><dd>{project.stack.join(", ")}</dd></div>
            <div className="study-meta-wide"><dt><L en="Links" zh={ui.links} /></dt><dd>{project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer">{slug === "handpick" ? "App Store" : <L en="Live demo" zh={ui.demo} />} ↗</a>}{project.sourceStatus ? sourceNote[project.sourceStatus] : <a href={project.sourceUrl} target="_blank" rel="noreferrer"><L en="Repository" zh={ui.repo} /> ↗</a>}<Link href="/#work"><L en="All work" zh={ui.allWork} /></Link><Link href="/#contact"><L en="Contact" zh={ui.contact} /></Link></dd></div>
          </dl>

          <footer className="study-next"><ProjectLink className="specimen-host" href={`/${nextProject.slug}`}><div className="study-next-thumb"><ProjectArtwork slug={nextProject.slug} alt={nextProject.coverAlt} altZh={nextZh.coverAlt} /></div><div><span><L en="Next project" zh={ui.next} /></span><strong>{nextProject.title}</strong><small>{kind(projectMeta[nextProject.slug as PortfolioProjectSlug].kind)} · {projectMeta[nextProject.slug as PortfolioProjectSlug].years}</small></div><span aria-hidden="true">↗</span></ProjectLink></footer>
        </article>
      </main>
    </div></LocaleProvider>
  );
}
