"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const BlockWorld = dynamic(() => import("./BlockWorld"), { ssr: false });

/** If WebGL is missing or the context dies, the page simply carries on without the scene. */
class SceneBoundary extends React.Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Fixed 3D layer behind the page. Sections marked `data-stage` are transparent
 * windows onto it; rendering stops whenever none of them is on screen.
 */
export function Stage() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const windows = document.querySelectorAll("[data-stage]");
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)));
      setVisible(onScreen.size > 0);
    });
    windows.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[100lvh]">
      <SceneBoundary>
        <BlockWorld running={visible} />
      </SceneBoundary>
    </div>
  );
}
