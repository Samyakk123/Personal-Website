import React from "react";
import { education, skills } from "../data";
import { Tags } from "./Icons";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <h2 className="section__title"><span>01</span> About</h2>
        <div className="about">
          <div className="about__text">
            <p>
              I'm a full stack developer who enjoys making complex products feel simple and fast. My
              work spans real-time trading interfaces, GraphQL and REST APIs, cloud functions, and
              polished React front ends, from fintech and e-commerce to open source.
            </p>
            <p>
              I also love teaching. As a University of Toronto teaching assistant across four courses
              I learned to explain hard ideas clearly, a habit that carries into code reviews and
              documentation every day.
            </p>
          </div>

          <article className="card edu">
            <p className="card__kicker">Education</p>
            <h3>{education.school}</h3>
            <p className="edu__degree">{education.degree}</p>
            <p className="muted">{education.field}</p>
            <div className="edu__meta">
              <span>{education.dates}</span>
              <span className="pill">{education.gpa}</span>
            </div>
          </article>
        </div>

        <div className="skills">
          {skills.map((s) => (
            <div className="skills__group" key={s.group}>
              <h3>{s.group}</h3>
              <Tags items={s.items} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
