import { useState, useEffect, useRef } from "react";
import type { Renderer } from "../lib/animate";
export default function ParticleArt({
  index,
  dark,
  reduced,
  mask,
}: {
  index: number;
  dark: boolean;
  reduced: boolean;
  mask: string;
}) {
  const paused = reduced;
  const [failed, fail] = useState(false);
  const [visible, setVisible] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const renderer = useRef<Renderer | null>(null);
  const scene = useRef({ index, dark, paused });
  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "240px" },
    );
    io.observe(canvas.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    scene.current = { index, dark, paused };
    renderer.current?.update(scene.current);
  }, [index, dark, paused]);
  useEffect(() => {
    if (!visible || failed || reduced) return;
    let live = true;
    import("../lib/animate")
      .then(({ animate }) => {
        if (live && canvas.current)
          renderer.current =
            animate(canvas.current, scene.current, () => fail(true)) || null;
      })
      .catch(() => {
        if (live) fail(true);
      });
    return () => {
      live = false;
      renderer.current?.dispose();
      renderer.current = null;
    };
  }, [visible, failed, reduced]);
  return (
    <>
      <canvas ref={canvas} aria-hidden />
      <i aria-hidden style={{ maskImage: mask }} />
    </>
  );
}
