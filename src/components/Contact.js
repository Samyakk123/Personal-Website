import React from "react";
import { profile } from "../data";
import { Github, Linkedin, Mail, Download } from "./Icons";

export default function Contact() {
  return (
    <section className="section section--alt contact" id="contact">
      <div className="container contact__inner">
        <h2 className="contact__title">Let's build something together.</h2>
        <p className="muted">
          I'm always happy to talk about new roles, interesting problems, or teaching and mentoring.
        </p>
        <a className="btn btn--primary btn--lg" href={`mailto:${profile.email}`}>
          <Mail aria-hidden /> {profile.email}
        </a>
        <div className="contact__links">
          <a href={profile.github} target="_blank" rel="noreferrer"><Github aria-hidden /> GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin aria-hidden /> LinkedIn</a>
          {profile.resumes.map((r) => (
            <a key={r.href} href={r.href} target="_blank" rel="noreferrer"><Download aria-hidden /> {r.label}</a>
          ))}
        </div>
      </div>
      <footer className="footer container">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </section>
  );
}
