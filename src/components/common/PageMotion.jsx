import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function PageMotion() {
  const { pathname } = useLocation();
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting, intersectionRatio }) => {
        if (isIntersecting && intersectionRatio >= 0.12) {
          target.classList.add("is-visible");
          observer.unobserve(target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -10% 0px" });
    const observed = new WeakSet();
    const observe = () => document.querySelectorAll("[data-reveal], .article-body p, .article-body h5").forEach((element) => {
      if (observed.has(element) || element.classList.contains("is-visible")) return;
      observed.add(element);
      element.classList.add("reveal-ready");
      observer.observe(element);
    });
    observe();
    const mutations = new MutationObserver(observe);
    mutations.observe(document.querySelector(".page-sheet"), { childList: true, subtree: true });

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    let target = window.scrollY;
    let current = target;
    const stop = () => { cancelAnimationFrame(frame); frame = 0; target = current = window.scrollY; };
    const animate = () => {
      current += (target - current) * 0.24;
      if (Math.abs(target - current) < 0.6) {
        window.scrollTo({ top: target, behavior: "instant" });
        frame = 0;
        return;
      }
      window.scrollTo({ top: current, behavior: "instant" });
      frame = requestAnimationFrame(animate);
    };
    const wheel = (event) => {
      if (!finePointer.matches || reduced.matches || event.ctrlKey || event.metaKey || event.shiftKey || !event.cancelable) return;
      for (let node = event.target; node instanceof Element && node !== document.body; node = node.parentElement) {
        if (node.matches("dialog, [data-native-scroll]")) return;
        const overflow = getComputedStyle(node).overflowY;
        if (/(auto|scroll)/.test(overflow) && node.scrollHeight > node.clientHeight) return;
      }
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
      if (!frame) current = target = window.scrollY;
      const limit = Math.max(0, document.documentElement.scrollHeight - innerHeight);
      const next = Math.max(0, Math.min(limit, target + delta));
      if (next === target && !frame) return;
      event.preventDefault();
      target = next;
      if (!frame) frame = requestAnimationFrame(animate);
    };
    window.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("pointerdown", stop, { passive: true });
    window.addEventListener("keydown", stop);
    window.addEventListener("touchstart", stop, { passive: true });
    return () => {
      stop(); observer.disconnect(); mutations.disconnect();
      document.querySelectorAll(".reveal-ready:not(.is-visible)").forEach((element) => element.classList.remove("reveal-ready"));
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("pointerdown", stop);
      window.removeEventListener("keydown", stop);
      window.removeEventListener("touchstart", stop);
    };
  }, [pathname]);
  return null;
}
