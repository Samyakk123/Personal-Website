import React from "react";
import { profile, highlights } from "../data";
import { Github, Linkedin, Mail, Download } from "./Icons";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container">
        <p className="eyebrow">
          <span className="dot" /> Full Stack Developer at BitGo
        </p>
        <h1 className="hero__name">
          {profile.first} <span>{profile.last}</span>
        </h1>
        <p className="hero__role">{profile.role}</p>
        <p className="hero__tagline">{profile.tagline}</p>

        <div className="hero__actions">
          <a className="btn btn--primary" href={profile.resumes[0].href} target="_blank" rel="noreferrer">
            <Download aria-hidden /> Resume
          </a>
          <a className="btn" href={`mailto:${profile.email}`}>
            <Mail aria-hidden /> Get in touch
          </a>
          <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github />
          </a>
          <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin />
          </a>
        </div>

        <dl className="stats">
          {highlights.map((h) => (
            <div className="stat" key={h.label}>
              <dt>{h.value}</dt>
              <dd>{h.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
