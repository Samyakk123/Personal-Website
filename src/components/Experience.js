import React from "react";
import { experience, teaching, earlier } from "../data";
import { Tags, External } from "./Icons";

function Entry({ e, compact }) {
  return (
    <li className={"entry" + (e.current ? " entry--current" : "")}>
      <div className="entry__head">
        <div>
          <h4 className="entry__role">{e.role}</h4>
          <p className="entry__org">
            {e.orgHref ? (
              <a href={e.orgHref} target="_blank" rel="noreferrer">{e.org} <External aria-hidden /></a>
            ) : e.org}
          </p>
        </div>
        {e.dates && <p className="entry__dates">{e.dates}{e.current && <span className="badge">Current</span>}</p>}
      </div>
      <ul className={"bullets" + (compact ? " bullets--compact" : "")}>
        {e.bullets.map((b) => <li key={b}>{b}</li>)}
      </ul>
      {e.link && (
        <a className="textlink" href={e.link.href} target="_blank" rel="noreferrer">
          {e.link.label} <External aria-hidden />
        </a>
      )}
      <Tags items={e.tags} />
    </li>
  );
}

function Group({ title, items, compact }) {
  return (
    <div className="group">
      <h3 className="group__title">{title}</h3>
      <ol className="timeline">
        {items.map((e) => <Entry key={e.role + e.org} e={e} compact={compact} />)}
      </ol>
    </div>
  );
}

export default function Experience() {
  return (
    <section className="section section--alt" id="experience">
      <div className="container">
        <h2 className="section__title"><span>02</span> Experience</h2>
        <Group title="Software engineering" items={experience} />
        <Group title="Teaching & leadership" items={teaching} />
        <Group title="Earlier experience" items={earlier} compact />
      </div>
    </section>
  );
}
