import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export function animate() {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  const context = gsap.context(() => {
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(".art", {
        yPercent: 22,
        opacity: 0,
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom 20%",
          scrub: true,
        },
      });
      gsap.fromTo(
        "figure",
        { "--scan": "0%" },
        {
          "--scan": "100%",
          scrollTrigger: {
            trigger: "figure",
            start: "top 90%",
            end: "bottom 40%",
            scrub: true,
          },
        },
      );
      gsap.utils.toArray<HTMLElement>("section h2").forEach((el) => {
        gsap.from(el, {
          clipPath: "inset(0 98% 0 0)",
          duration: 0.65,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 98%", once: true },
        });
      });
      if (document.querySelector("#projects article"))
        gsap.from("#projects article", {
          y: 32,
          stagger: 0.1,
          scrollTrigger: { trigger: "#projects" },
        });
    });
    media.add(
      "(min-width: 1051px) and (prefers-reduced-motion: no-preference)",
      () => {
        const removers = gsap.utils
          .toArray<HTMLElement>(".track")
          .map((row) => {
            const distance = () =>
              Math.max(0, row.scrollWidth - row.clientWidth);
            const tween = gsap.to(row, {
              scrollLeft: distance,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "center 70%",
                end: "center 30%",
                invalidateOnRefresh: true,
                scrub: true,
              },
            });
            const focus = () => tween.scrollTrigger?.disable(false);
            const blur = () => tween.scrollTrigger?.enable();
            row.addEventListener("focusin", focus);
            row.addEventListener("focusout", blur);
            return () => {
              row.removeEventListener("focusin", focus);
              row.removeEventListener("focusout", blur);
            };
          });
        return () => removers.forEach((fn) => fn());
      },
    );
  });
  const observer = new ResizeObserver(() => ScrollTrigger.refresh());
  observer.observe(document.querySelector("main")!);
  document.fonts.ready.then(() => ScrollTrigger.refresh());
  return () => {
    observer.disconnect();
    media.revert();
    context.revert();
  };
}
