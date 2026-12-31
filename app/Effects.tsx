"use client";
import Script from "next/script";
import dynamic from "next/dynamic";
import { Component, type ReactNode, useEffect, useState } from "react";
const Scene = dynamic(() => import("./Scene"), { ssr: false });
class DecorativeBoundary extends Component<{ children: ReactNode }> {
  state = { lost: false };
  static getDerivedStateFromError() {
    return { lost: true };
  }
  render() {
    return this.state.lost ? null : this.props.children;
  }
}
export default function Effects() {
  const [active, setActive] = useState(false);
  useEffect(() => {
    let disposed = false,
      clear: (() => void) | undefined;
    const doc = document.documentElement;
    const start = () => {
      clear?.();
      const allow =
        !doc.classList.contains("still") &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches;
      setActive(allow && !!window.WebGL2RenderingContext);
      if (!allow) return;
      let cancelled = false;
      clear = () => {
        cancelled = true;
      };
      import("./motion").then(({ animate }) => {
        if (!disposed && !cancelled) clear = animate();
      });
    };
    window.addEventListener("mo:settings", start);
    if (doc.dataset.scene) start();
    return () => {
      disposed = true;
      clear?.();
      window.removeEventListener("mo:settings", start);
    };
  }, []);
  return (
    <>
      <Script src="/ui.js" type="module" />
      {active && (
        <div className="space" aria-hidden="true" inert>
          <DecorativeBoundary>
            <Scene />
          </DecorativeBoundary>
        </div>
      )}
    </>
  );
}
