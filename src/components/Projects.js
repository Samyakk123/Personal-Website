import React from "react";
import { projects } from "../data";
import { Tags, Github, ArrowUpRight } from "./Icons";

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <h2 className="section__title"><span>03</span> Projects</h2>
        <div className="grid">
          {projects.map((p) => (
            <article className="card project" key={p.title}>
              <div className="project__top">
                <h3>{p.title}</h3>
                <div className="project__links">
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer" aria-label={`${p.title} on GitHub`}>
                      <Github />
                    </a>
                  )}
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer" aria-label={`${p.title} ${p.liveLabel || "live site"}`}>
                      <ArrowUpRight />
                    </a>
                  )}
                </div>
              </div>
              <p className="project__blurb">{p.blurb}</p>
              <ul className="bullets bullets--compact">
                {p.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
              <Tags items={p.tags} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
