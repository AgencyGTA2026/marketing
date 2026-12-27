// Offline renderer. Node 24+, ffmpeg with libx264, Playwright with Chromium.
// Run from the repo root: node scripts/render-reel.mjs [output.mp4]
// PLAYWRIGHT_PATH may point to a separate Playwright installation.
import { spawn } from "node:child_process";
import { once } from "node:events";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { projectCaption, projects } from "../lib/data/projects.ts";

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || "playwright");
const fps = 30;
const chapterDuration = 4;
const duration = 4 + projects.length * chapterDuration;
const shots = {
  PermiPro: ["permipro-dashboard", "#1949ed", 0.599, 0.421],
  "Ottawa Burger Spot": ["ottawa-burger-landing", "#ffba32", 0.14, 0.86],
  Coachly: ["coachly-session", "#207253"],
  AutoBlogWriter: ["autoblogwriter-landing", "#bba8ff", 0.115, 0.8],
};

function asset(path, type = "image/webp") {
  return "data:" + type + ";base64," + readFileSync("public" + path).toString("base64");
}

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  const page = await browser.newPage();
  await page.setContent('<canvas width="1920" height="1080"></canvas>');
  await page.evaluate(setup, {
    fonts: ["inter-700Bold", "mono"].map((name) =>
      asset("/bayline-studio/" + name + ".woff", "font/woff"),
    ),
    mascot: asset("/bayline-studio/mac.webp"),
    chapters: projects.map((project) => {
      const { name, image, archived } = project;
      const [screen, accent, x, y] = shots[name];
      return {
        name,
        caption: projectCaption(project),
        archived,
        accent,
        x,
        y,
        cover: asset(image),
        screen: asset("/projects/" + screen + ".webp"),
      };
    }),
    chapterDuration,
  });
  const encoder = spawn(
    "ffmpeg",
    [
      "-v",
      "error",
      "-y",
      "-f",
      "image2pipe",
      "-framerate",
      String(fps),
      "-c:v",
      "mjpeg",
      "-i",
      "pipe:0",
      "-an",
      "-vf",
      "scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p",
      "-colorspace",
      "bt709",
      "-color_primaries",
      "bt709",
      "-color_trc",
      "bt709",
      "-c:v",
      "libx264",
      "-crf",
      "21",
      "-preset",
      "medium",
      "-threads",
      "4",
      "-g",
      "60",
      "-movflags",
      "+faststart",
      process.argv[2] || "public/bayline-reel.mp4",
    ],
    { stdio: ["pipe", "ignore", "inherit"] },
  );
  const done = once(encoder, "close");
  for (let frame = 0; frame < fps * duration; frame++) {
    const data = await page.evaluate((time) => window.frame(time), frame / fps);
    if (!encoder.stdin.write(Buffer.from(data, "base64"))) await once(encoder.stdin, "drain");
  }
  encoder.stdin.end();
  const [code] = await done;
  if (code) throw Error("ffmpeg exited with " + code);
} finally {
  await browser.close();
}

// Keep frame generation deterministic for seeking, previews and final encoding.
async function setup({ fonts, mascot, chapters, chapterDuration }) {
  const canvas = document.querySelector("canvas");
  const c = canvas.getContext("2d", { alpha: false });
  const W = canvas.width,
    H = canvas.height,
    blue = "#1949ed",
    ink = "#101114",
    paper = "#fcfcf9";
  const image = async (src) => {
    const img = new Image();
    img.src = src;
    await img.decode();
    return img;
  };
  for (const [i, url] of fonts.entries()) {
    const face = new FontFace(i ? "Mono" : "Inter", "url(" + url + ")");
    document.fonts.add(await face.load());
  }
  const mac = await image(mascot);
  for (const shot of chapters) {
    shot.cover = await image(shot.cover);
    shot.screen = await image(shot.screen);
  }
  const ramp = (t, start, length) => Math.max(0, Math.min(1, (t - start) / length));
  const out = (u) => 1 - (1 - u) ** 4;
  const smooth = (u) => u * u * (3 - 2 * u);
  const burst = (u) => 1 + 2.3 * (u - 1) ** 3 + 1.3 * (u - 1) ** 2;
  function box(x, y, w, h, r, fill, stroke) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.lineWidth = 6;
      c.strokeStyle = stroke;
      c.stroke();
    }
  }
  function text(str, x, y, size, color, align = "left", mono = false, limit = W) {
    c.font = size + "px " + (mono ? "Mono" : "Inter");
    c.letterSpacing = (mono ? 0.02 : -0.073) * size + "px";
    c.textAlign = align;
    c.textBaseline = "alphabetic";
    c.fillStyle = color;
    const width = c.measureText(str).width;
    if (width > limit) return text(str, x, y, (size * limit) / width - 0.1, color, align, mono);
    c.fillText(str, x, y);
  }
  function logo(x, y, s, color) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    c.fillStyle = color;
    c.fill(new Path2D("M0 34 17 0h13L13 34zm19 0L36 0h13L32 34Z"));
    c.restore();
  }
  function star(x, y, r, rotation, color) {
    c.save();
    c.translate(x, y);
    c.rotate(rotation);
    c.fillStyle = color;
    for (let i = 0; i < 4; i++) {
      c.fillRect(-r, -r * 0.135, 2 * r, r * 0.27);
      c.rotate(Math.PI / 4);
    }
    c.restore();
  }
  function sparkle(x, y, s) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    c.fillStyle = paper;
    c.fill(new Path2D("M0 -1Q.04 -.05 .8 0Q.04 .05 0 1Q-.04 .05 -.8 0Q-.04 -.05 0 -1"));
    c.restore();
  }
  function title(t, closing) {
    box(0, 0, W, H, 0, blue);
    const move = out(ramp(t, 0, 0.52));
    const pop = burst(ramp(t, 0.15, 0.68));
    text(
      closing ? "Let’s build." : "Bayline Digital",
      942,
      342 - (1 - move) * 400,
      closing ? 337 : 300,
      paper,
      "center",
      false,
      1760,
    );
    c.save();
    c.translate(960, 723 + (1 - pop) * 800 - 10 * Math.sin(t * 4));
    c.rotate((pop - 1) * 0.32);
    c.drawImage(mac, -315, -308, 630, 617);
    c.restore();
    for (const [x, y, s] of [
      [585, 671, 59],
      [520, 740, 30],
      [1320, 540, 78],
      [1403, 606, 39],
    ]) {
      sparkle(x, y, s * pop * (0.87 + 0.13 * Math.cos(t * 6 + x)));
    }
    const offset = (1 - out(ramp(t, 0.25, 0.6))) * 540;
    logo(103 - offset, 800, 2, paper);
    text(closing ? "Bayline Digital" : "Studio reel", 99 - offset, 960, 68, paper);
    text(
      closing ? "baylinedigital.com" : "Toronto, ON",
      1820 + offset,
      960,
      closing ? 56 : 68,
      paper,
      "right",
    );
  }
  function mouse(x, y, t) {
    const click = smooth(ramp(t, 3.15, 0.14)) - smooth(ramp(t, 3.29, 0.14));
    const wave = ramp(t, 3.27, 0.5);
    c.save();
    c.translate(x, y);
    c.scale(1 - click * 0.17, 1 - click * 0.17);
    if (wave > 0) {
      c.globalAlpha = 1 - wave;
      c.beginPath();
      c.arc(0, 0, 100 * out(wave), 0, 2 * Math.PI);
      c.strokeStyle = blue;
      c.lineWidth = 7;
      c.stroke();
      c.globalAlpha = 1;
    }
    c.lineJoin = "round";
    c.lineWidth = 5;
    c.fillStyle = ink;
    c.strokeStyle = paper;
    const path = new Path2D("M0 0L17 78L32 56L53 89L70 78L48 46L75 41Z");
    c.fill(path);
    c.stroke(path);
    c.restore();
  }
  function project(index, t) {
    const { cover, screen, name, caption, archived, accent, x, y } = chapters[index];
    const enter = out(ramp(t, 0, 0.5));
    box(0, 0, W, H, 0, paper);
    logo(92, 69, 1.65, blue);
    text("0" + (index + 1) + " / 0" + chapters.length, 210, 115, 42, ink, "left", true);
    text(caption, 1828, 115, 43, ink, "right", true);
    text(name, 77 - (1 - enter) * W, 368, 244, ink, "left", false, 1460);
    star(1740, 298, 92 * enter, t * 1.4, blue);
    const top = 442 + (1 - out(ramp(t, 0.06, 0.56))) * 660;
    c.save();
    box(88, top, 1744, 790, 36);
    c.clip();
    const width = 1744 * (1.19 - 0.1 * Math.min(t, 2.1));
    const height = (width * cover.height) / cover.width;
    c.drawImage(
      cover,
      960 - width / 2,
      top + (name === "PermiPro" ? 263 : 340) - height / 2,
      width,
      height,
    );
    c.restore();
    box(88, top, 1744, 790, 36, null, ink);

    // The colour expands out of the corner of the project photograph.
    const reveal = smooth(ramp(t, 1.45, 0.64));
    if (!reveal) return;
    c.save();
    c.translate(index % 2 ? 120 : 1800, 970);
    c.fillStyle = accent;
    c.beginPath();
    c.arc(0, 0, reveal * 2110, 0, 2 * Math.PI);
    c.fill();
    c.restore();
    const rise = out(ramp(t, 1.62, 0.6)),
      push = smooth(ramp(t, 2.3, 1.5));
    const sign = index % 2 ? 1 : -1;
    c.save();
    c.translate(960 + (1 - rise) * sign * 960, 524 + (1 - rise) * 1200);
    c.rotate(sign * ((1 - rise) * 0.29 + 0.028 - 0.047 * push));
    c.scale(0.93 + 0.053 * push, 0.93 + 0.053 * push);
    const sw = Math.min(1470, (918 * screen.width) / screen.height),
      sh = (sw * screen.height) / screen.width,
      bar = 78;
    const left = -sw / 2,
      sy = (bar - sh) / 2;
    box(left + 19, sy - bar + 21, sw, sh + bar, 26, ink);
    box(left, sy - bar, sw, sh + bar, 26, paper);
    c.save();
    c.clip();
    c.drawImage(screen, left, sy, sw, sh);
    c.restore();
    box(left, sy - bar, sw, sh + bar, 26, null, ink);
    box(left, sy - 3, sw, 6, 0, ink);
    for (let j = 0; j < 3; j++) box(left + 30 + 30 * j, sy - 49, 19, 19, 10, ink);
    text(archived ? name + " · Archived project" : name, 0, sy - 23, 46, ink, "center");
    star(-left - 49, sy - 39, 22, t * 1.25, blue);
    const u = out(ramp(t, 2.12, 0.98));
    if (!archived && u > 0)
      mouse(left + sw * x + (1 - u) * 970, sy + sh * y + (1 - u) * 710 - Math.sin(u * Math.PI) * 146, t);
    c.restore();
  }
  // A pair of diagonal cuts echoes the two strokes in the Bayline mark.
  function scene(i, t) {
    if (i === 0) title(t, false);
    else if (i > chapters.length) title(t, true);
    else project(i - 1, t);
  }
  window.frame = (time) => {
    const i = time < 2 ? 0 : Math.floor((time - 2) / chapterDuration) + 1;
    const t = i === 0 ? time : time - 2 - (i - 1) * chapterDuration;
    const length = i === 0 ? 2 : chapterDuration;
    scene(i, t);
    if (i <= chapters.length && t > length - 0.34) {
      const u = smooth(ramp(t, length - 0.34, 0.34));
      const x = (W + 870) * u - 260;
      c.save();
      c.transform(1, 0, -0.45, 1, 0, 0);
      box(x, 0, 92, H, 0, blue);
      box(x + 134, 0, 92, H, 0, blue);
      c.beginPath();
      c.rect(-1, 0, x - 15, H);
      c.clip();
      c.transform(1, 0, 0.45, 1, 0, 0);
      scene(i + 1, 0);
      c.restore();
    }
    return canvas.toDataURL("image/jpeg", 0.96).split(",")[1];
  };
}
