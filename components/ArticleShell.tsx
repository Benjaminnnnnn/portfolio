import Link from "next/link";
import type { CSSProperties } from "react";
import { getNextProject, type PortfolioProject, type PortfolioProjectSlug } from "@/data/portfolio-projects";
import { projectVisuals, projectScopeNotes } from "@/data/project-visuals";
import { projectArt } from "@/data/project-art";
import { projectMeta } from "@/data/project-meta";
import { ProjectLink } from "./site/ProjectTransition";
import { SiteChrome } from "./site/SiteChrome";
import { HandpickStudy } from "./HandpickStudy";
import { MotionSense } from "./MotionSense";
import { LeaseReplay } from "./LeaseReplay";
import { Compare } from "./Compare";
import { CityFigure } from "./CityFigure";
import { LoopVideo } from "./LoopVideo";
import { ProjectArtwork } from "./ProjectArtwork";
import { ProjectDiagram } from "./ProjectDiagram";
import { StudyImage } from "./StudyImage";

const sourceNote = { pending: "Source publication pending", private: "Private repository" } as const;

export function ArticleShell({ project }: { project: PortfolioProject }) {
  const slug = project.slug as PortfolioProjectSlug;
  const nextProject = getNextProject(slug);
  const art = projectArt[slug];
  const meta = projectMeta[slug];
  return (
    <div className={`article-root study-art-directed study-${slug} study-layout-${art.layout}`} style={{ "--project-accent": art.accent, "--study-paper": art.paper, "--study-ink": art.ink, "--study-contrast": art.contrast } as CSSProperties}>
      <SiteChrome />
      <main className="article-scroll no-scrollbar">
        <article className="article-shell">
          <header className="study-header">
            <Link className="study-back" href="/#work">← All projects</Link>
            <h1>{project.study?.title ?? project.title}</h1>
            <p className="study-context">{project.study && `${project.title} · `}{project.context} · {meta.years}</p>
            {slug === "handpick" && <div className="handpick-intro">
              <p>{project.summary}</p>
              <a href={project.demoUrl} target="_blank" rel="noreferrer">View on the App Store ↗</a>
            </div>}
          </header>
          {slug === "handpick" ? <HandpickStudy /> : slug === "ppe-motion" ? <>
            <MotionSense />
            <section className="study-intro" aria-label="About MotionSense">
              <p>{project.summary}</p>
              <p className="study-scope">A faster squat can finish while another is still in progress. Switch to Actual time to see the gap. Normalized playback lines up each repetition from start to finish so you can compare knee flexion at the same percentage of the movement.</p>
            </section>
          </> : <>
            <figure className="study-hero">
              <div className="study-hero-stage specimen-host"><ProjectArtwork slug={slug} alt={project.coverAlt} /></div>
              <figcaption><span>{meta.specimen}</span><span>Product preview</span></figcaption>
            </figure>
            <section className="study-intro" aria-label="About this project">
              <p>{project.summary}</p>
              <p className="study-scope">{projectScopeNotes[slug]}</p>
              {project.demoUrl && <a className="study-source" href={project.demoUrl} target="_blank" rel="noreferrer">Open live demo <span aria-hidden="true">↗</span></a>}
              {project.sourceStatus ? <span className="study-source project-source-pending">{sourceNote[project.sourceStatus]}</span> : <a className="study-source" href={project.sourceUrl} target="_blank" rel="noreferrer">View repository <span aria-hidden="true">↗</span></a>}
            </section>

            {project.study && <section className="study-finding" aria-label="Main result">
              <p>{project.study.finding}</p>
              <dl>{project.study.figures.map(figure => <div key={figure.label}><dt>{figure.label}</dt><dd>{figure.value}</dd></div>)}</dl>
            </section>}

            <div className="study-gallery">
              {art.screen && <figure className="study-screen-spread">
                {art.screenVideo
                  ? <LoopVideo className="study-video" src={art.screenVideo} label={project.coverAlt} />
                  : <StudyImage src={project.cover} alt={project.coverAlt} full visual={{ title: "The interface", caption: art.screen }} />}
                <figcaption><span>{art.screenVideo ? "Interface recording" : "Interface capture"}</span><p>{art.screen}</p></figcaption>
              </figure>}
              {projectVisuals[slug].map((visual, index) => {
                return <section className={`study-chapter study-panel-${index + 1}${visual.replay ? " study-chapter-replay" : ""}${visual.wide ? " study-chapter-wide" : ""}${visual.crop || visual.capture || visual.video || visual.figure ? " study-panel-capture" : " study-panel-diagram"}`} key={visual.title} aria-labelledby={`detail-${index}`}>
                  <figure className="study-visual">
                    {visual.after && visual.capture ? <Compare before={visual.capture} after={visual.after} labels={["Before", "After"]} alt={visual.title} width={1440} height={900} /> : visual.figure ? <CityFigure kind={visual.figure} /> : visual.video ? <LoopVideo className="study-video" src={visual.video} label={`${visual.title}. ${visual.caption}`} /> : visual.crop || visual.capture ? <StudyImage src={visual.capture ?? project.cover} alt={visual.capture ? visual.title : project.coverAlt} visual={visual} full={!!visual.capture} /> : visual.replay ? <LeaseReplay /> : <ProjectDiagram kind={visual.diagram!} slug={slug} />}
                    <figcaption><span className="study-panel-number" aria-hidden="true">0{index + 1}</span><div><h2 id={`detail-${index}`}>{visual.title}</h2><p>{visual.caption}</p></div></figcaption>
                  </figure>
                </section>;
              })}
            </div>
          </>}

          <details className="study-notes"><summary>Implementation notes</summary><div>{project.chapters.map(chapter => <section key={chapter.eyebrow}><h2>{chapter.title}</h2>{chapter.body.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</section>)}</div></details>

          {project.evidence && !project.sourceStatus ? <nav className="study-evidence" aria-label="Project code and notes"><span>Code & notes</span>{project.evidence.map(item => <a key={item.href} href={item.href} target="_blank" rel="noreferrer">{item.label} ↗</a>)}</nav> : null}

          <dl className="study-meta">
            <div><dt>Years</dt><dd>{meta.years}</dd></div>
            <div><dt>Type</dt><dd>{meta.kind}</dd></div>
            <div><dt>Context</dt><dd>{project.context}</dd></div>
            <div className="study-meta-wide"><dt>Stack</dt><dd>{project.stack.join(", ")}</dd></div>
            <div className="study-meta-wide"><dt>Links</dt><dd>{project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer">{slug === "handpick" ? "App Store" : "Live demo"} ↗</a>}{project.sourceStatus ? sourceNote[project.sourceStatus] : <a href={project.sourceUrl} target="_blank" rel="noreferrer">Repository ↗</a>}<Link href="/#work">All work</Link><Link href="/#contact">Contact</Link></dd></div>
          </dl>

          <footer className="study-next"><ProjectLink className="specimen-host" href={`/${nextProject.slug}`}><div className="study-next-thumb"><ProjectArtwork slug={nextProject.slug} alt={nextProject.coverAlt} /></div><div><span>Next project</span><strong>{nextProject.title}</strong><small>{projectMeta[nextProject.slug as PortfolioProjectSlug].kind} · {projectMeta[nextProject.slug as PortfolioProjectSlug].years}</small></div><span aria-hidden="true">↗</span></ProjectLink></footer>
        </article>
      </main>
    </div>
  );
}
