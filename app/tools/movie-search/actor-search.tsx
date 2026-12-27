"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useEffectEvent,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { TextField } from "@/components/field";
import type { Suggestion } from "./tmdb";

type Found =
  | { for: string; actors: Suggestion[] }
  | { for: string; failed: true };

export function ActorSearch() {
  const router = useRouter();
  const listId = useId();
  const input = useRef<HTMLInputElement>(null);
  /** Enter was pressed before the suggestions arrived. */
  const waiting = useRef(false);
  const [text, setText] = useState("");
  const [found, setFound] = useState<Found | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [error, setError] = useState<string>();

  const name = text.trim();
  const looking = name.length >= 2;
  const current = looking && found?.for === name ? found : null;
  const actors = current && "actors" in current ? current.actors : [];
  const showList = open && looking;

  function openActor(actor: Suggestion) {
    // The results show the name, so empty the box for the next search.
    setText("");
    setOpen(false);
    setActive(-1);
    input.current?.blur();
    router.push(`/tools/movie-search?actor=${actor.id}`);
  }

  function openBestMatch(from: Suggestion[]) {
    const exact = from.find((a) => a.name.toLowerCase() === name.toLowerCase());
    const best = exact ?? from[0];
    if (best) openActor(best);
  }

  const onFound = useEffectEvent((actors: Suggestion[]) => {
    setFound({ for: name, actors });
    if (waiting.current) openBestMatch(actors);
    waiting.current = false;
  });

  // Ask for suggestions once typing pauses, and drop answers that come too late.
  useEffect(() => {
    if (!looking) return;
    const stop = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(
          `/tools/movie-search/actors?name=${encodeURIComponent(name.toLowerCase())}`,
          { signal: stop.signal },
        );
        if (!response.ok) throw new Error(`Answered ${response.status}.`);
        const { actors } = await response.json();
        onFound(actors);
      } catch {
        if (!stop.signal.aborted) setFound({ for: name, failed: true });
      }
    }, 250);
    return () => {
      clearTimeout(timer);
      stop.abort();
    };
  }, [name, looking]);

  function onKeyDown(event: KeyboardEvent) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Escape") {
      setOpen(false);
      setActive(-1);
    } else if (event.key === "Enter" && showList && actors[active]) {
      event.preventDefault();
      openActor(actors[active]);
    } else if (
      (event.key === "ArrowDown" || event.key === "ArrowUp") &&
      actors.length > 0
    ) {
      event.preventDefault();
      setOpen(true);
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((now) =>
        now === -1 && step === -1
          ? actors.length - 1
          : (now + step + actors.length) % actors.length,
      );
    }
  }

  // Enter, or the search key on a phone.
  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (name.length < 2) {
      setError("Type an actor’s name first.");
      return;
    }
    setOpen(true);
    if (current) openBestMatch(actors);
    else waiting.current = true;
  }

  return (
    <form onSubmit={onSubmit} noValidate className="max-w-110">
      <div className="relative">
        <TextField
          ref={input}
          label="Actor’s name"
          value={text}
          error={error}
          onChange={(event) => {
            setText(event.target.value);
            waiting.current = false;
            setOpen(true);
            setActive(-1);
            setError(undefined);
          }}
          onKeyDown={onKeyDown}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          autoComplete="off"
          enterKeyHint="search"
          spellCheck={false}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={showList && actors.length > 0}
          aria-controls={listId}
          aria-activedescendant={
            showList && actors[active] ? `${listId}-${active}` : undefined
          }
        />
        <div
          // Keeps the box focused, so a tap on a name isn't lost.
          onMouseDown={(event) => event.preventDefault()}
          className={`absolute inset-x-0 top-full z-10 mt-1 overflow-hidden rounded-xl border border-control bg-surface shadow-lg ${showList ? "" : "hidden"}`}
        >
          <ul id={listId} role="listbox" aria-label="Actors">
            {actors.map((actor, index) => (
              <li
                key={actor.id}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={index === active}
                onClick={() => openActor(actor)}
                onMouseEnter={() => setActive(index)}
                className="flex min-h-16 cursor-pointer items-center gap-3 px-3 py-2 aria-selected:bg-leaf"
              >
                <span className="h-12 w-8 flex-none overflow-hidden rounded bg-bark-soft">
                  {actor.photoPath && (
                    <Image
                      src={`https://image.tmdb.org/t/p/w92${actor.photoPath}`}
                      alt=""
                      width={92}
                      height={138}
                      unoptimized
                      className="size-full object-cover"
                    />
                  )}
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold">{actor.name}</span>
                  <span className="block truncate text-base text-muted">
                    {actor.knownFor}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <p
            role="status"
            className={actors.length > 0 ? "sr-only" : "px-4 py-3 text-muted"}
          >
            {!showList
              ? ""
              : !current
                ? "Looking…"
                : "failed" in current
                  ? "Suggestions didn’t load. Check your connection and keep typing."
                  : actors.length === 0
                    ? "No one found. Check the spelling."
                    : `${actors.length} suggestions`}
          </p>
        </div>
      </div>
    </form>
  );
}
