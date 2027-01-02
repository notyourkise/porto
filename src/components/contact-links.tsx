"use client";

import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
} from "@phosphor-icons/react";
import { useState } from "react";

type Props = {
  email: string;
  github: string;
  linkedin: string;
  labels: {
    copyEmail: string;
    copied: string;
    sendEmail: string;
  };
};

export function ContactLinks({ email, github, linkedin, labels }: Props) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="mt-8 flex flex-col items-center gap-4">
      {email && (
        <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/8 px-4 py-2">
          <span className="font-mono text-sm select-all sm:text-base">{email}</span>
          <button
            type="button"
            onClick={copy}
            className="contact-copy inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl bg-white/14 px-3.5 text-sm font-medium transition-colors hover:bg-white/22"
          >
            {copied ? (
              <>
                <CheckIcon aria-hidden="true" className="size-4" /> {labels.copied}
              </>
            ) : (
              <>
                <CopyIcon aria-hidden="true" className="size-4" /> {labels.copyEmail}
              </>
            )}
          </button>
          <span className="sr-only" aria-live="polite">
            {copied ? labels.copied : ""}
          </span>
        </div>
      )}

      <div className="flex flex-wrap justify-center gap-3">
        {email && (
          <a href={`mailto:${email}`} className="contact-link">
            <EnvelopeSimpleIcon aria-hidden="true" className="size-5" />
            {labels.sendEmail}
            <ArrowUpRightIcon aria-hidden="true" />
          </a>
        )}
        {github && (
          <a href={github} target="_blank" rel="noopener noreferrer" className="contact-link">
            <GithubLogoIcon aria-hidden="true" className="size-5" />
            GitHub
            <ArrowUpRightIcon aria-hidden="true" />
          </a>
        )}
        {linkedin && (
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className="contact-link">
            <LinkedinLogoIcon aria-hidden="true" className="size-5" />
            LinkedIn
            <ArrowUpRightIcon aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
