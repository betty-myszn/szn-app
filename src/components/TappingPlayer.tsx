"use client";

import { useEffect, useRef, useState } from "react";

// YouTube's IFrame API, loaded once on first play. The plain embed's ?start= is only a hint: on some
// phones it plays from 0:00 and elsewhere it lands on the keyframe before (46:02 for a clip set to
// 46:29), so members sat through half a workshop before the tapping. The API seeks to the second.
type YTPlayer = { seekTo(s: number, ahead: boolean): void; playVideo(): void; pauseVideo(): void; getCurrentTime(): number; destroy(): void };
declare global {
  interface Window {
    YT?: { Player: new (el: HTMLElement, opts: object) => YTPlayer; PlayerState: { PLAYING: number } };
    onYouTubeIframeAPIReady?: () => void;
  }
}
let ytApi: Promise<void> | null = null;
function loadYouTubeApi(): Promise<void> {
  if (window.YT?.Player) return Promise.resolve();
  if (!ytApi) {
    ytApi = new Promise((resolve) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { prev?.(); resolve(); };
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(tag);
    });
  }
  return ytApi;
}

/** One tapping session: a slice of a workshop replay, played with YouTube's own start and end so
 *  she lands on the first tapping line and it stops at "and so it is". Like ReplayPlayer, it never
 *  knows the video until the server has checked she's a member. */
export default function TappingPlayer({ slug, title, poster }: { slug: string; title: string; poster: string }) {
  const [clip, setClip] = useState<{ youtubeId: string; start: number; end: number } | null>(null);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!playing || !clip || !host.current) return;
    let player: YTPlayer | null = null;
    let timer: ReturnType<typeof setInterval> | undefined;
    let alive = true;
    const { start, end } = clip;
    loadYouTubeApi().then(() => {
      if (!alive || !host.current || !window.YT) return;
      const mount = document.createElement("div");
      host.current.appendChild(mount);
      player = new window.YT.Player(mount, {
        host: "https://www.youtube-nocookie.com",
        videoId: clip.youtubeId,
        width: "100%",
        height: "100%",
        playerVars: { start, end, autoplay: 1, rel: 0, modestbranding: 1, playsinline: 1 },
        events: {
          onReady: (e: { target: YTPlayer }) => { e.target.seekTo(start, true); e.target.playVideo(); },
          onStateChange: (e: { target: YTPlayer; data: number }) => {
            // Never let it run from earlier than the tapping, whatever the phone does with ?start=.
            if (e.data === window.YT?.PlayerState.PLAYING && e.target.getCurrentTime() < start - 1) e.target.seekTo(start, true);
          },
        },
      });
      // Stop at "and so it is" even where the end parameter is ignored.
      timer = setInterval(() => { if (player && player.getCurrentTime?.() >= end) player.pauseVideo(); }, 500);
    });
    return () => { alive = false; if (timer) clearInterval(timer); player?.destroy(); };
  }, [playing, clip]);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/tapping/clip?id=${encodeURIComponent(slug)}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (!cancelled) { if (d?.youtubeId) setClip(d); else setFailed(true); } })
      .catch(() => { if (!cancelled) setFailed(true); });
    return () => { cancelled = true; };
  }, [slug]);

  return (
    <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", background: "#000", borderRadius: 14, overflow: "hidden", border: "2px solid #000" }}>
      {playing && clip ? (
        <div ref={host} title={title} className="tapping-yt" style={{ position: "absolute", inset: 0 }} />
      ) : (
        <button
          type="button"
          onClick={() => clip && setPlaying(true)}
          disabled={!clip}
          aria-label={`Play ${title}`}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", padding: 0, border: 0, cursor: clip ? "pointer" : "default", background: "#000" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={poster} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          {failed ? (
            <span style={{ position: "absolute", left: 16, right: 16, bottom: 16, padding: "10px 14px", background: "#fff", color: "#000", fontSize: 13, fontWeight: 600, borderRadius: 10 }}>
              This session didn&apos;t load. Refresh the page to try again.
            </span>
          ) : (
            <span
              aria-hidden="true"
              style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 76, height: 76, borderRadius: "50%", background: "var(--pink)", border: "3px solid #fff", display: "grid", placeItems: "center", opacity: clip ? 1 : 0.6 }}
            >
              <span style={{ width: 0, height: 0, marginLeft: 6, borderTop: "14px solid transparent", borderBottom: "14px solid transparent", borderLeft: "22px solid #fff" }} />
            </span>
          )}
        </button>
      )}
    </div>
  );
}
