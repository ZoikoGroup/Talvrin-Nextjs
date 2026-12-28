"use client";

import { MouseEvent, useEffect, useRef, useState } from "react";
import { IBM_Plex_Sans } from "next/font/google";
import HeroScreen from "./HeroScreen";

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Set to true to click the 4 monitor corners, then set back to false
const CALIBRATE: boolean = false;

type Point = [number, number];

// Screen corners as fractions of hero.png: top-left, top-right, bottom-right, bottom-left
const CORNERS: Point[] = [
  [541 / 1030, 58 / 435],
  [978 / 1030, 36 / 435],
  [976 / 1030, 328 / 435],
  [532 / 1030, 320 / 435],
];

function toMatrix([[x0, y0], [x1, y1], [x2, y2], [x3, y3]]: Point[]) {
  const dx1 = x1 - x2,
    dx2 = x3 - x2,
    sx = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2,
    dy2 = y3 - y2,
    sy = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / den;
  const h = (dx1 * sy - sx * dy1) / den;
  const a = x1 - x0 + g * x1,
    b = x3 - x0 + h * x3;
  const d = y1 - y0 + g * y1,
    e = y3 - y0 + h * y3;
  return `matrix3d(${a / 440},${d / 440},0,${g / 440},${b / 280},${e / 280},0,${h / 280},0,0,1,0,${x0},${y0},0,1)`;
}

function Scene() {
  const boxRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0, nw: 0, nh: 0, mobile: false });
  const [picked, setPicked] = useState<Point[]>([]);

  const measure = () => {
    const box = boxRef.current;
    const img = imgRef.current;
    if (!box || !img?.naturalWidth) return;
    setSize({
      w: box.clientWidth,
      h: box.clientHeight,
      nw: img.naturalWidth,
      nh: img.naturalHeight,
      mobile: !window.matchMedia("(min-width: 1024px)").matches,
    });
  };

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    measure();
    return () => observer.disconnect();
  }, []);

  const scale = size.nw ? Math.max(size.w / size.nw, size.h / size.nh) : 0;
  const width = size.nw * scale;
  const height = size.nh * scale;
  const left = (size.w - width) * (size.mobile ? 1 : 0.5);
  const top = (size.h - height) * 0.5;
  const INSET = 0.02; // bigger = smaller screen
  const cx = CORNERS.reduce((sum, [x]) => sum + x, 0) / 4;
  const cy = CORNERS.reduce((sum, [, y]) => sum + y, 3) / 4;
  const corners: Point[] =
    picked.length === 4
      ? picked
      : CORNERS.map(
          ([x, y]): Point => [x + (cx - x) * INSET, y + (cy - y) * INSET],
        );
  const pick = (event: MouseEvent<HTMLDivElement>) => {
    if (!CALIBRATE || !scale) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const point: Point = [
      (event.clientX - rect.left - left) / width,
      (event.clientY - rect.top - top) / height,
    ];
    setPicked((prev) => (prev.length === 4 ? [point] : [...prev, point]));
  };

  return (
    <div
      ref={boxRef}
      onClick={pick}
      className="relative aspect-[530/435] w-full overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto"
    >
      <img
        ref={imgRef}
        src="/images/home/hero.png"
        alt=""
        onLoad={measure}
        className="absolute inset-0 size-full object-cover object-right lg:object-center"
      />
      {scale > 0 && (
        <div
          className={`absolute left-0 top-0 h-[280px] w-[440px] origin-top-left ${CALIBRATE && picked.length < 4 ? "opacity-30" : ""}`}
          style={{
            transform: toMatrix(
              corners.map(
                ([x, y]): Point => [left + x * width, top + y * height],
              ),
            ),
          }}
        >
          <HeroScreen />
        </div>
      )}
      {CALIBRATE && (
        <pre className="absolute bottom-2 right-2 bg-black/80 p-2 text-xs text-white">
          Clicked {picked.length}/4{"\n"}
          {picked
            .map(([x, y]) => `[${x.toFixed(4)}, ${y.toFixed(4)}],`)
            .join("\n")}
        </pre>
      )}
    </div>
  );
}

export default function HeroSection() {
  return (
    <section
      className={`${plex.className} relative w-full overflow-hidden bg-[#0B0B22] lg:aspect-[1040/435]`}
    >
      <div className="relative z-10 px-5 py-12 sm:px-8 lg:pointer-events-none lg:absolute lg:inset-0 lg:flex lg:items-center lg:p-0">
        <div className="lg:mx-auto lg:w-[calc(100%-4rem)] lg:max-w-7xl lg:[container-type:inline-size]">
          <p className="text-xs font-semibold uppercase text-[#F5B544] lg:text-[1.3cqw] lg:leading-[1.78cqw]">
            Evidence-led intelligence for global public markets
          </p>
          <span className="mt-3 block h-1 w-[60px] rounded-full bg-[#6C5CE7] lg:mt-[1cqw] lg:h-[0.33cqw] lg:w-[6.33cqw]" />
          <h1 className="mt-5 text-4xl font-bold leading-[1.12] text-white sm:text-5xl lg:mt-[1.78cqw] lg:whitespace-nowrap lg:text-[4.28cqw] lg:leading-[4.55cqw]">
            See the evidence.
            <br />
            Before you trust the view.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/90 lg:mt-[1.78cqw] lg:whitespace-nowrap lg:text-[1.59cqw] lg:leading-[2.22cqw]">
            Source-linked research, rigorous financial analysis and{" "}
            <br className="hidden lg:block" />
            continuous monitoring — helping you understand what the{" "}
            <br className="hidden lg:block" />
            evidence supports and when it changes.
          </p>
          <div className="pointer-events-auto mt-7 flex flex-col gap-4 sm:flex-row lg:mt-[2.55cqw] lg:w-fit lg:gap-[1.89cqw]">
            <a
              href="/connect/request-access"
              className="flex h-12 items-center justify-center rounded-lg bg-[#6C5CE7] px-6 font-semibold text-white hover:bg-[#5B4BD6] lg:h-[4.17cqw] lg:w-[16.55cqw] lg:rounded-[0.67cqw] lg:px-0 lg:text-[1.5cqw]"
            >
              Request Access
            </a>
            <a
              href="/product/overview"
              className="flex h-12 items-center justify-center rounded-lg border-2 border-white px-6 font-semibold text-white hover:bg-white/10 lg:h-[4.17cqw] lg:w-[20.28cqw] lg:rounded-[0.67cqw] lg:border-[0.17cqw] lg:px-0 lg:text-[1.5cqw]"
            >
              Explore the Platform
            </a>
          </div>
          <p className="mt-5 text-sm text-white/70 lg:mt-[1.78cqw] lg:text-[1.2cqw]">
            Research and intelligence. No trade execution. No stock tips.
          </p>
        </div>
      </div>
      <Scene />
    </section>
  );
}
