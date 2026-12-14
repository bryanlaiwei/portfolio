"use client";

import { useEffect } from "react";

/**
 * Wires the static page up: scroll reveal and hero drift, the nav's current-section mark, in-page jumps, experience
 * dialogs, copy-email and project card clicks. Everything works on the server-rendered markup, so the page reads fine
 * before this runs. All listeners hang off one AbortController so a remount never doubles them.
 */
export default function Enhancements() {
  useEffect(() => {
    const ac = new AbortController();
    const signal = ac.signal;
    const timers = new Set<number>();
    const root = document.documentElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const $ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => el.querySelector<T>(s);
    const $$ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => [...el.querySelectorAll<T>(s)];
    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
      return id;
    };
    const cancel = (id: number | undefined) => {
      if (id === undefined) return;
      clearTimeout(id);
      timers.delete(id);
    };

    // ----- motion: pieces rise in as they scroll into view; the hero drifts away as the page scrolls -----
    root.dataset.enhanced = "";
    const landTimers = new Map<HTMLElement, number>();
    // a piece marked data-reveal-with="<selector>" rises together with the piece it names. It is also watched itself, so
    // it rises on its own when it comes into view first (a jump straight to the page end) and drops back only once it
    // has left the screen itself: on a short screen the piece it follows can scroll away while it is still in view.
    const followers = $$("[data-reveal-with]");
    const followersOf = (el: HTMLElement) => followers.filter((f) => el.matches(f.dataset.revealWith ?? ""));
    // once landed, the reveal rules let go so the element's own hover transitions apply again
    const land = (el: HTMLElement, delay: number) => {
      el.style.setProperty("--rd", `${delay}ms`);
      el.classList.add("in");
      cancel(landTimers.get(el));
      landTimers.set(
        el,
        later(() => {
          el.classList.add("landed");
          el.style.removeProperty("--rd");
        }, delay + 1200),
      );
      followersOf(el)
        .filter((f) => !f.classList.contains("in"))
        .forEach((f) => land(f, delay + 120));
    };
    // off the screen entirely, a piece drops back to its hidden start so it rises again next time
    const reset = (el: HTMLElement) => {
      cancel(landTimers.get(el));
      landTimers.delete(el);
      el.classList.remove("in", "landed");
      el.style.removeProperty("--rd");
    };
    // pieces already on screen when the page opens wait a beat, so the rise is seen rather than over before the eye gets there
    const opened = performance.now();
    const baseDelay = () => (performance.now() - opened < 900 ? 200 : 0);
    const reveal = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting && !e.target.classList.contains("in"))
          .map((e) => e.target as HTMLElement)
          .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
          .forEach((el, i) => land(el, baseDelay() + Math.min(i, 6) * 60));
      },
      // a piece rises as soon as it is just inside the screen
      { rootMargin: "0px 0px -4% 0px", threshold: 0 },
    );
    const gone = new IntersectionObserver(
      (entries) => entries.forEach((e) => !e.isIntersecting && reset(e.target as HTMLElement)),
      { threshold: 0 },
    );
    // the last lines of the page can never get that far up the screen: at the very bottom, show whatever is in view
    const revealAtEnd = () => {
      if (innerHeight + scrollY < root.scrollHeight - 4) return;
      $$("[data-reveal]:not(.in)")
        .filter((el) => el.getBoundingClientRect().top < innerHeight)
        .forEach((el, i) => land(el, i * 60));
    };
    addEventListener("scroll", revealAtEnd, { passive: true, signal });
    $$("[data-reveal]").forEach((el) => {
      if (reduced) {
        el.classList.add("in", "landed");
        return;
      }
      reveal.observe(el);
      gone.observe(el);
    });
    const heroEl = $(".hero");
    let heroH = heroEl?.offsetHeight || innerHeight;
    let heroFrame = 0;
    const paintHero = () => {
      heroFrame = 0;
      const p = Math.min(1, Math.max(0, scrollY / heroH));
      heroEl?.style.setProperty("--hp", p.toFixed(4));
    };
    if (heroEl && !reduced) {
      addEventListener(
        "scroll",
        () => {
          if (!heroFrame) heroFrame = requestAnimationFrame(paintHero);
        },
        { passive: true, signal },
      );
      addEventListener(
        "resize",
        () => {
          heroH = heroEl.offsetHeight || innerHeight;
          paintHero();
        },
        { signal },
      );
      paintHero();
    }

    // ----- nav: the link of the section being read lights up, fading in and out (no sliding pill) -----
    const spyLinks = $$<HTMLAnchorElement>(".nav a[data-jump]");
    const spySections = spyLinks.map((a) => document.getElementById(a.dataset.jump ?? ""));
    let spyFrame = 0;
    const paintSpy = () => {
      spyFrame = 0;
      // a section counts once its top passes the upper third of the screen; at the very bottom the last one wins, since
      // a short last section can never get its top that far up
      const line = innerHeight * 0.35;
      let current = -1;
      spySections.forEach((s, i) => {
        if (s && s.getBoundingClientRect().top <= line) current = i;
      });
      if (innerHeight + scrollY >= root.scrollHeight - 4) current = spySections.length - 1;
      spyLinks.forEach((a, i) =>
        i === current ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current"),
      );
    };
    const spy = () => {
      if (!spyFrame) spyFrame = requestAnimationFrame(paintSpy);
    };
    addEventListener("scroll", spy, { passive: true, signal });
    addEventListener("resize", spy, { signal });
    paintSpy();

    // ----- in-page jumps -----
    document.addEventListener(
      "click",
      (ev) => {
        const a = (ev.target as Element | null)?.closest<HTMLElement>("[data-jump]");
        if (!a || ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
        const el = document.getElementById(a.dataset.jump ?? "");
        if (!el) return;
        ev.preventDefault();
        el.scrollIntoView({ block: "start" });
      },
      { signal },
    );

    // ----- project cards: anywhere on a card except the Demo/Live/GitHub pills opens the repo -----
    $$("#projects .card").forEach((card) =>
      card.addEventListener(
        "click",
        (e) => {
          if ((e.target as Element).closest("a")) return;
          const a = $<HTMLAnchorElement>("h3 a", card);
          if (a) window.open(a.href, "_blank", "noopener");
        },
        { signal },
      ),
    );
    $$("#projects .card .tags").forEach((t) => {
      t.style.cursor = "pointer";
    });

    // ----- experience detail dialogs -----
    // a body taller than the screen scrolls inside the dialog; mark which edges have more content so they fade
    const markScroll = (body: HTMLElement) => {
      const toggle = (name: string, on: boolean) => (on ? body.setAttribute(name, "") : body.removeAttribute(name));
      toggle("data-more-above", body.scrollTop > 2);
      toggle("data-more-below", body.scrollHeight - body.clientHeight - body.scrollTop > 2);
    };
    $$(".detail-body").forEach((body) => body.addEventListener("scroll", () => markScroll(body), { passive: true, signal }));
    addEventListener("resize", () => $$(".detail-body").forEach(markScroll), { signal });
    $$("[data-detail]").forEach((btn) =>
      btn.addEventListener(
        "click",
        (ev) => {
          const d = document.getElementById(btn.dataset.detail ?? "") as HTMLDialogElement | null;
          if (d?.showModal) d.showModal();
          // showModal focuses the close button, and Safari then draws its keyboard focus ring after a tap. Opened by a
          // tap or a click (detail > 0), the panel takes focus instead; opened from the keyboard, focus stays on close.
          if (d && (ev as MouseEvent).detail > 0) $(".detail-panel", d)?.focus({ preventScroll: true });
          const body = d && $(".detail-body", d);
          if (body) {
            body.scrollTop = 0;
            markScroll(body);
          }
        },
        { signal },
      ),
    );
    $$<HTMLDialogElement>("dialog.detail").forEach((d) => {
      d.addEventListener(
        "click",
        (e) => {
          if (e.target === d) d.close();
        },
        { signal },
      );
      $$("[data-close]", d).forEach((b) => b.addEventListener("click", () => d.close(), { signal }));
    });

    // ----- copy email -----
    const toast = $("#toast");
    const toastText = $("#toast-text");
    let toastTimer: number | undefined;
    const copyTimers = new Map<HTMLElement, number>();
    const showToast = (text: string) => {
      if (!toast || !toastText) return;
      toastText.textContent = text;
      toast.classList.add("on");
      cancel(toastTimer);
      toastTimer = later(() => toast.classList.remove("on"), 1600);
    };
    const copyText = async (value: string) => {
      // some browsers leave the clipboard call waiting forever (no answer, no error); after a second the older copy
      // command takes over, so a tap always gets a "copied" or a fallback message
      try {
        const done = await Promise.race([
          navigator.clipboard.writeText(value).then(() => true),
          new Promise<boolean>((resolve) => later(() => resolve(false), 1000)),
        ]);
        if (done) return true;
      } catch {}
      try {
        const ta = document.createElement("textarea");
        ta.value = value;
        ta.setAttribute("readonly", "");
        ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        ta.remove();
        return ok;
      } catch {
        return false;
      }
    };
    $$("[data-copy]").forEach((btn) =>
      btn.addEventListener(
        "click",
        async () => {
          const value = btn.dataset.copy ?? "";
          if (await copyText(value)) {
            btn.dataset.state = "copied";
            showToast(`${value} copied`);
            cancel(copyTimers.get(btn));
            copyTimers.set(
              btn,
              later(() => {
                delete btn.dataset.state;
              }, 1600),
            );
          } else {
            const t = $(".idle", btn);
            if (t) {
              const range = document.createRange();
              range.selectNodeContents(t);
              const sel = getSelection();
              sel?.removeAllRanges();
              sel?.addRange(range);
            }
            showToast(`Copy blocked here: ${value}`);
          }
        },
        { signal },
      ),
    );

    return () => {
      ac.abort();
      reveal.disconnect();
      gone.disconnect();
      cancelAnimationFrame(heroFrame);
      cancelAnimationFrame(spyFrame);
      timers.forEach((id) => clearTimeout(id));
    };
  }, []);

  return null;
}
