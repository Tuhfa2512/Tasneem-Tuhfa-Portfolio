import { useRef, useState } from "react";
import { contact } from "../data/content.js";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "./Icons.jsx";
import Section from "./Section.jsx";

const icons = { github: GitHubIcon, linkedin: LinkedInIcon };

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // Fallback for older browsers or non-secure contexts.
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.appendChild(field);
  field.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(field);
  if (!ok) throw new Error("Copy failed");
}

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | copied | error
  const timer = useRef(null);

  const handleCopy = async () => {
    try {
      await copyText(contact.email);
      setStatus("copied");
    } catch (e) {
      setStatus("error");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), 2500);
  };

  return (
    <Section id="contact" number="08" title="Contact">
      <p className="max-w-2xl text-lg text-muted">{contact.intro}</p>

      <p className="mt-8">
        <a
          href={`mailto:${contact.email}`}
          className="break-all font-serif text-2xl font-medium text-accent underline decoration-1 underline-offset-8 hover:decoration-2 sm:text-4xl"
        >
          {contact.email}
        </a>
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a href={`mailto:${contact.email}`} className="btn btn-primary">
          <MailIcon />
          Send an email
        </a>
        <button type="button" onClick={handleCopy} className="btn">
          {status === "copied" ? <CheckIcon /> : <CopyIcon />}
          {status === "copied" ? "Copied" : "Copy email"}
        </button>
        <p role="status" aria-live="polite" className="text-sm text-muted">
          {status === "copied" ? "Email address copied to clipboard." : ""}
          {status === "error"
            ? "Could not copy. Please select the address and copy it manually."
            : ""}
        </p>
      </div>

      <ul className="mt-12 divide-y divide-line border-y border-line">
        {contact.links.map((link) => {
          const Icon = icons[link.icon];
          return (
            <li key={link.label}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-4 hover:text-accent"
              >
                <span className="flex min-w-0 items-center gap-3">
                  {Icon ? <Icon className="h-5 w-5 shrink-0" /> : null}
                  <span className="font-medium">{link.label}</span>
                  <span className="truncate text-muted group-hover:text-accent">
                    {link.text}
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
                <ArrowUpRightIcon className="h-4 w-4 shrink-0" />
              </a>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
