import React from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiMail, FiDownload, FiArrowUpRight, FiExternalLink } from "react-icons/fi";

export const Github = FaGithub;
export const Linkedin = FaLinkedinIn;
export const Mail = FiMail;
export const Download = FiDownload;
export const ArrowUpRight = FiArrowUpRight;
export const External = FiExternalLink;

export function Tags({ items }) {
  if (!items || !items.length) return null;
  return (
    <ul className="tags">
      {items.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
}
