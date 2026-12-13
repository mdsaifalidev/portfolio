"use client";

import { Command } from "cmdk";
import {
  ArrowUpRight,
  Copy,
  CornerDownLeft,
  FileText,
  FolderGit2,
  Hash,
  Mail,
  Moon,
  NotebookPen,
  Search,
  Sparkles,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";
import { trackEvent } from "@/lib/analytics";
import { openChat } from "@/lib/chat-events";
import type { PaletteItem } from "@/lib/palette";
import { toggleTheme } from "@/lib/theme";

const groupIcons = { Navigate: Hash, Projects: FolderGit2, Writing: NotebookPen, Links: ArrowUpRight };

const itemClass =
  "flex cursor-pointer items-center gap-3 px-3 py-2.5 text-step-0 text-text data-[selected=true]:bg-surface data-[selected=true]:text-accent";

function ActionsGroup({
  copied,
  onAskAi,
  onOpenResume,
  onEmail,
  onCopyEmail,
  onToggleTheme,
}: {
  copied: boolean;
  onAskAi: () => void;
  onOpenResume: () => void;
  onEmail: () => void;
  onCopyEmail: () => void;
  onToggleTheme: () => void;
}) {
  return (
    <Command.Group heading="Actions">
      <Command.Item value="action-ask-ai" keywords={["ask", "ai", "assistant", "chat"]} onSelect={onAskAi} className={itemClass}>
        <Sparkles className="size-4 shrink-0 text-muted" aria-hidden="true" />
        Ask my AI
      </Command.Item>
      <Command.Item value="action-resume" keywords={["resume", "cv", "pdf", "download"]} onSelect={onOpenResume} className={itemClass}>
        <FileText className="size-4 shrink-0 text-muted" aria-hidden="true" />
        Open resume (PDF)
      </Command.Item>
      <Command.Item value="action-email" keywords={["email", "mail", "contact", "hire"]} onSelect={onEmail} className={itemClass}>
        <Mail className="size-4 shrink-0 text-muted" aria-hidden="true" />
        Email Saif
      </Command.Item>
      <Command.Item value="action-copy-email" keywords={["copy", "email", "contact", profile.email]} onSelect={onCopyEmail} className={itemClass}>
        <Copy className="size-4 shrink-0 text-muted" aria-hidden="true" />
        {copied ? "Email copied" : "Copy email address"}
      </Command.Item>
      <Command.Item value="action-theme" keywords={["theme", "dark", "light", "mode"]} onSelect={onToggleTheme} className={itemClass}>
        <Moon className="size-4 shrink-0 text-muted" aria-hidden="true" />
        Toggle light / dark theme
      </Command.Item>
    </Command.Group>
  );
}

export function CommandPalette({ items, open, onClose }: { items: PaletteItem[]; open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setSearch("");
      setCopied(false);
      dialog.showModal();
      if (!window.matchMedia("(pointer: coarse)").matches) {
        inputRef.current?.focus();
      }
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const close = () => {
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = undefined;
    }
    dialogRef.current?.close();
  };

  const go = (item: PaletteItem) => {
    close();
    if (item.group === "Projects") trackEvent("project_link_click", { label: item.label });
    if (item.external) window.open(item.href, "_blank", "noopener,noreferrer");
    else router.push(item.href);
  };

  const groups = (["Navigate", "Projects", "Writing", "Links"] as const)
    .map((group) => ({ group, items: items.filter((i) => i.group === group) }))
    .filter((g) => g.items.length > 0);

  const question = search.trim();

  const handleAskAi = () => {
    close();
    openChat();
  };

  const handleOpenResume = () => {
    close();
    trackEvent("resume_download", { label: "palette" });
    window.open(profile.resume, "_blank", "noopener");
  };

  const handleEmail = () => {
    close();
    window.location.assign(`mailto:${profile.email}`);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(close, 700);
    } catch {
      window.location.assign(`mailto:${profile.email}`);
    }
  };

  const handleToggleTheme = () => {
    toggleTheme();
    close();
  };

  const actionsProps = {
    copied,
    onAskAi: handleAskAi,
    onOpenResume: handleOpenResume,
    onEmail: handleEmail,
    onCopyEmail: handleCopyEmail,
    onToggleTheme: handleToggleTheme,
  };

  return (
    <dialog
      ref={dialogRef}
      className="palette-dialog"
      data-ui
      aria-label="Command menu"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) close();
      }}
    >
      <Command label="Command menu" loop className="flex max-h-[min(75vh,36rem)] flex-col">
        <div className="flex items-center gap-3 border-b border-border px-4 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-accent"> {/* data-ui panel divider, taste-skill-ignore */}
          <Search className="size-4 shrink-0 text-muted" aria-hidden="true" />
          <Command.Input
            ref={inputRef}
            enterKeyHint="go"
            value={search}
            onValueChange={setSearch}
            placeholder="Search the site, or ask my AI a question…"
            className="h-12 w-full bg-transparent text-step-1 text-text placeholder:text-muted focus:outline-none"
          />
          <kbd className="border border-border px-1.5 py-0.5 text-step-0 text-muted">Esc</kbd>
        </div>

        <Command.List className="overflow-y-auto overscroll-contain p-2 pb-3 [scrollbar-width:thin]">
          <Command.Empty className="px-3 py-6 text-center text-step-0 text-muted">No matches. Press Enter to ask my AI instead.</Command.Empty>

          {question && (
            <Command.Group heading="Assistant" forceMount>
              <Command.Item
                forceMount
                value={`ask-ai ${question}`}
                onSelect={() => {
                  close();
                  openChat({ question });
                }}
                className={itemClass}
              >
                <Sparkles className="size-4 shrink-0 text-accent" aria-hidden="true" />
                <span className="truncate">
                  Ask my AI: <span className="text-muted">&quot;{question}&quot;</span>
                </span>
                <CornerDownLeft className="ml-auto size-3.5 shrink-0 text-muted" aria-hidden="true" />
              </Command.Item>
            </Command.Group>
          )}

          {!question && <ActionsGroup {...actionsProps} />}

          {groups.map(({ group, items }) => {
            const Icon = groupIcons[group];
            return (
              <Command.Group key={group} heading={group}>
                {items.map((item) => (
                  <Command.Item key={item.id} value={item.id} keywords={[item.label, ...(item.keywords ?? [])]} onSelect={() => go(item)} className={itemClass}>
                    <Icon className="size-4 shrink-0 text-muted" aria-hidden="true" />
                    <span className="truncate">{item.label}</span>
                    {item.hint && <span className="ml-auto shrink-0 text-step-0 text-muted">{item.hint}</span>}
                    {item.external && <ArrowUpRight className="size-3.5 shrink-0 text-muted" aria-hidden="true" />}
                  </Command.Item>
                ))}
              </Command.Group>
            );
          })}

          {question && <ActionsGroup {...actionsProps} />}
        </Command.List>
      </Command>
    </dialog>
  );
}
