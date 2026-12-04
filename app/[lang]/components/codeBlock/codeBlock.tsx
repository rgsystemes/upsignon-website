"use client";
import { Code } from "@geist-ui/core";
import { isValidElement, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { defaultLocale, getDictionary } from "../../../../translations/translations";
import styles from "./codeBlock.module.css";

function textOf(node: React.ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: React.ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

export const CodeBlock = (p: { name?: string; children: React.ReactNode }) => {
  const pathname = usePathname();
  const locale = pathname?.split("/")?.[1] || defaultLocale;
  const t = getDictionary(locale);
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(textOf(p.children));
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      <Code block classic name={p.name} className={styles.code}>
        {p.children}
      </Code>
      <button type="button" className={styles.copyButton} onClick={copy} aria-live="polite">
        {copied ? t.codeCopied : t.copyCode}
      </button>
    </div>
  );
};
