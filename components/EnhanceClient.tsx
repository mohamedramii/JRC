"use client";

// The only code of the site that runs in the visitor's browser. The pages themselves are written on the
// server; this adds what needs a browser: the phone menu, the home slideshow, counting numbers, the
// movement on scroll, the documents filter, the quote form (opens WhatsApp or email) and a post's share and like buttons.
import { useEffect } from "react";

const WA_NUMBER = "962776053228";

// The words of the quote request that opens in WhatsApp or email; they come from the message files (see Enhance.tsx)
export type QuoteWords = { heading: string; name: string; phone: string; service: string; languages: string; details: string; emailSubject: string };

export default function EnhanceClient({ quote }: { quote: QuoteWords }) {
  useEffect(() => {
    const html = document.documentElement;
    const ac = new AbortController();
    const on = <T extends EventTarget>(el: T | null, type: string, fn: (e: Event) => void, opts: AddEventListenerOptions = {}) =>
      el?.addEventListener(type, fn, { ...opts, signal: ac.signal });
    const all = <T extends HTMLElement = HTMLElement>(sel: string, from: ParentNode = document) => Array.from(from.querySelectorAll<T>(sel));
    const observers: IntersectionObserver[] = [];
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    let timer: ReturnType<typeof setInterval> | undefined;

    // The visitor's language is remembered so the site root opens in it next time
    try { localStorage.setItem("jrc-lang", html.lang); } catch {}

    // ---- Header / phone menu ----
    const header = document.querySelector<HTMLElement>(".header");
    const nav = document.querySelector<HTMLElement>(".nav");
    const menuBtn = document.querySelector<HTMLElement>(".menu-btn");
    const toTop = document.querySelector<HTMLElement>(".to-top");
    const subItems = all(".has-sub");
    const closeSubs = (except?: Element) => {
      subItems.forEach((item) => {
        if (item === except) return;
        item.classList.remove("open");
        item.querySelector(".sub-toggle")?.setAttribute("aria-expanded", "false");
      });
    };
    const closeMenu = () => { nav?.classList.remove("open"); menuBtn?.setAttribute("aria-expanded", "false"); };
    on(menuBtn, "click", () => {
      const open = nav!.classList.toggle("open");
      menuBtn!.setAttribute("aria-expanded", String(open));
    });
    on(document, "click", (e) => {
      const t = e.target as Element;
      if (nav?.classList.contains("open") && !nav.contains(t) && !menuBtn?.contains(t)) { closeMenu(); closeSubs(); }
      if (!t.closest(".has-sub")) closeSubs();
    });
    if (nav) all("a", nav).forEach((a) => on(a, "click", closeMenu));
    // Services menu: hover and focus open it (CSS); the arrow button opens it on touch screens and in the phone menu
    subItems.forEach((item) => {
      const btn = item.querySelector<HTMLElement>(".sub-toggle");
      on(btn, "click", (e) => {
        e.stopPropagation();
        const open = item.classList.toggle("open");
        btn!.setAttribute("aria-expanded", String(open));
        closeSubs(item);
      });
    });
    on(document, "keydown", (e) => { if ((e as KeyboardEvent).key === "Escape") { closeSubs(); closeMenu(); } });
    on(toTop, "click", () => window.scrollTo({ top: 0 }));

    // ---- Later slideshow photos load after the page has finished loading ----
    const showLater = () => all(".hero-slide.later").forEach((el) => el.classList.remove("later"));
    if (document.readyState === "complete") showLater(); else on(window, "load", showLater);

    // ---- Home slideshow; each slide has a caption that links to its service ----
    const slides = all(".hero-slide");
    const captions = all(".hero-caption");
    const dots = all(".hero-dots button");
    if (slides.length && dots.length) {
      let current = 0;
      const go = (i: number) => {
        slides[current].classList.remove("active"); dots[current].classList.remove("active");
        captions[current]?.classList.remove("active");
        current = i;
        void dots[current].offsetWidth; // restarts the progress bar even when the same dot is pressed again
        slides[current].classList.add("active"); dots[current].classList.add("active");
        captions[current]?.classList.add("active");
      };
      const restart = () => { clearInterval(timer); timer = setInterval(() => go((current + 1) % slides.length), 6000); };
      dots.forEach((b, i) => on(b, "click", () => { go(i); restart(); }));
      all(".hero-arrow").forEach((b) => on(b, "click", () => { go((current + (b.classList.contains("prev") ? slides.length - 1 : 1)) % slides.length); restart(); }));
      go(0); restart();
    }

    // ---- Counting numbers (home): they count up as soon as the page has opened and the row is in view ----
    const statsEl = document.querySelector(".stats");
    if (statsEl) {
      const counters = all("[data-count]");
      // each number waits at its starting value (2017 starts from 2000, the others from 0)
      counters.forEach((el) => { el.textContent = el.getAttribute("data-from") ?? "0"; });
      const countUp = () => {
        counters.forEach((el) => {
          const target = Number(el.getAttribute("data-count")), from = Number(el.getAttribute("data-from") ?? 0);
          let start: number | null = null;
          const step = (t: number) => {
            if (start === null) start = t;
            const p = Math.min((t - start) / 2200, 1);
            el.textContent = String(Math.round(from + (target - from) * (1 - Math.pow(1 - p, 3))));
            if (p < 1 && !ac.signal.aborted) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      };
      const whenSeen = () => {
        const obs = new IntersectionObserver((entries) => {
          if (!entries[0].isIntersecting) return;
          obs.disconnect();
          setTimeout(() => { if (!ac.signal.aborted) countUp(); }, 350);
        }, { threshold: 0.4 });
        obs.observe(statsEl);
        observers.push(obs);
      };
      if (document.readyState === "complete") whenSeen(); else on(window, "load", whenSeen);
    }

    // ---- Movement setup: cards one after another, picture and text from the two sides ----
    [".services-main", ".docs-grid", ".ind-grid", ".lang-grid", ".clients-grid", ".faq-list", ".vm-grid", ".contact-info", ".stamps"].forEach((sel) => {
      all(sel).forEach((grid) => {
        Array.from(grid.children).forEach((el, i) => {
          el.classList.add("reveal");
          if (!reduceMotion) (el as HTMLElement).style.transitionDelay = (i % 6) * 90 + "ms";
        });
      });
    });
    all(".about-media").forEach((el) => el.classList.add("from-start"));
    all(".about-text").forEach((el) => el.classList.add("from-end"));
    all(".cta-band, .map").forEach((el) => el.classList.add("zoom"));

    // Values cards: scattered left and right, then fly in together when the row comes into view
    all(".values").forEach((row) => {
      const cards = Array.from(row.children) as HTMLElement[];
      cards.forEach((card, i) => {
        card.classList.remove("reveal");
        card.classList.add("scatter");
        const side = i % 2 === 0 ? -1 : 1;
        card.style.setProperty("--sx", side * (180 + Math.random() * 260) + "px");
        card.style.setProperty("--sy", Math.random() * 240 - 120 + "px");
        card.style.setProperty("--sr", Math.random() * 40 - 20 + "deg");
      });
      const obs = new IntersectionObserver((entries) => {
        if (!entries[0].isIntersecting) return;
        cards.forEach((c) => c.classList.add("in"));
        obs.disconnect();
      }, { threshold: 0.25 });
      obs.observe(row);
      observers.push(obs);
    });

    // ---- Scroll progress bar, header shadow, back-to-top button and the pictures' slow drift ----
    const bar = document.querySelector<HTMLElement>(".scroll-progress");
    const pageHero = document.querySelector<HTMLElement>(".page-hero");
    const heroY = pageHero ? getComputedStyle(pageHero).backgroundPositionY : "50%";
    let ticking = false;
    const onScroll = () => {
      const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
      if (!reduceMotion) {
        if (y < innerHeight * 1.2) slides.forEach((s) => { s.style.translate = "0 " + y * 0.35 + "px"; });
        if (pageHero && y < innerHeight) pageHero.style.backgroundPositionY = "calc(" + heroY + " + " + y * 0.4 + "px)";
      }
      ticking = false;
    };
    on(window, "scroll", () => {
      header?.classList.toggle("scrolled", window.scrollY > 10);
      toTop?.classList.toggle("show", window.scrollY > 600);
      if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();

    // ---- Reveal on scroll ----
    const rev = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); rev.unobserve(en.target); } });
    }, { threshold: 0.12 });
    all(".reveal").forEach((el) => rev.observe(el));
    observers.push(rev);

    // ---- Welcome stamps (home): pressing a stamp stamps it again ----
    all(".stamp").forEach((stamp) => {
      on(stamp, "click", () => {
        stamp.classList.remove("press");
        void stamp.offsetWidth; // restarts the animation on every press
        stamp.classList.add("press");
      });
      on(stamp, "animationend", () => stamp.classList.remove("press"));
    });

    // ---- Documents filter (services) ----
    const filterBtns = all(".docs-filter button");
    filterBtns.forEach((btn) => {
      on(btn, "click", () => {
        filterBtns.forEach((b) => { b.classList.toggle("active", b === btn); b.setAttribute("aria-pressed", String(b === btn)); });
        const f = btn.getAttribute("data-filter");
        all(".doc").forEach((d) => d.classList.toggle("hide", f !== "all" && d.getAttribute("data-cat") !== f));
      });
    });

    // ---- Quote form: opens WhatsApp or email with the request written out ----
    const form = document.getElementById("quote-form") as HTMLFormElement | null;
    if (form) {
      const buildMessage = () => {
        const d = new FormData(form);
        const select = form.elements.namedItem("service") as HTMLSelectElement;
        const svc = select.options[select.selectedIndex].text;
        const lines = [quote.heading, `${quote.name}: ${d.get("name")}`, `${quote.phone}: ${d.get("phone")}`, `${quote.service}: ${svc}`, `${quote.languages}: ${d.get("languages")}`, `${quote.details}: ${d.get("message")}`];
        return lines.join("\n");
      };
      on(form, "submit", (e) => {
        e.preventDefault();
        if (!form.reportValidity()) return;
        window.open("https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(buildMessage()), "_blank", "noopener");
      });
      on(document.getElementById("send-email"), "click", () => {
        if (!form.reportValidity()) return;
        location.href = "mailto:info@jrc-translation.com?subject=" + encodeURIComponent(quote.emailSubject) + "&body=" + encodeURIComponent(buildMessage());
      });
    }

    // ---- Blog post: share and like ----
    // Likes are kept in this browser only; a shared count needs an online service to store it.
    const post = document.querySelector<HTMLElement>(".post[data-post]");
    if (post) {
      const slug = post.getAttribute("data-post");
      const pageUrl = location.href.split("#")[0].split("?")[0];
      const postTitle = () => document.querySelector(".page-hero h1")?.textContent ?? document.title;
      const store = {
        get: <T,>(k: string, d: T): T => { try { return JSON.parse(localStorage.getItem("jrc-blog:" + slug + ":" + k) ?? "null") ?? d; } catch { return d; } },
        set: (k: string, v: unknown) => { try { localStorage.setItem("jrc-blog:" + slug + ":" + k, JSON.stringify(v)); } catch {} },
      };
      all(".share-btn", post).forEach((b) => {
        on(b, "click", (e) => {
          e.preventDefault();
          const u = encodeURIComponent(pageUrl), t = encodeURIComponent(postTitle());
          const links: Record<string, string> = {
            whatsapp: "https://wa.me/?text=" + t + "%20" + u,
            facebook: "https://www.facebook.com/sharer/sharer.php?u=" + u,
            linkedin: "https://www.linkedin.com/sharing/share-offsite/?url=" + u,
            x: "https://twitter.com/intent/tweet?url=" + u + "&text=" + t,
          };
          const kind = b.getAttribute("data-share") ?? "";
          if (kind === "copy") {
            const done = () => {
              const m = post.querySelector<HTMLElement>(".share-copied");
              if (!m) return;
              m.hidden = false;
              setTimeout(() => { m.hidden = true; }, 2000);
            };
            if (navigator.clipboard) navigator.clipboard.writeText(pageUrl).then(done, done); else done();
          } else {
            window.open(links[kind], "_blank", "noopener,width=640,height=560");
          }
        });
      });
      const likeBtn = post.querySelector<HTMLElement>(".like-btn"), likeCount = post.querySelector<HTMLElement>(".like-count");
      if (likeBtn && likeCount) {
        let liked = store.get("liked", false);
        const renderLike = (n: number) => { likeBtn.setAttribute("aria-pressed", String(liked)); likeCount.textContent = String(n); };
        renderLike(store.get("likes", 0));
        on(likeBtn, "click", () => {
          liked = !liked;
          store.set("liked", liked);
          const n = Math.max(0, (Number(likeCount.textContent) || 0) + (liked ? 1 : -1));
          renderLike(n);
          store.set("likes", n);
        });
      }
    }

    return () => {
      ac.abort();
      clearInterval(timer);
      observers.forEach((o) => o.disconnect());
    };
  }, [quote]);

  return null;
}
