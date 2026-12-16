"use client";
// Customer video review player.
// autoPlay (Vlad, Dec 16, 2026): plays MUTED only while the video is on screen and pauses
// when it scrolls away, so only the one you look at moves. Captions (cues) are drawn on
// the video, because without sound the captions are the review. "Tap for sound" turns the
// sound on and starts the video from the beginning; only one video has sound at a time.
// autoPlay={false}: the old behavior, a play button and sound on tap.
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import PlayIcon from "@/public/oldMedia/couch/videoIcon.png";
import { VideoCopmpnent } from "@/types";
import type { Cue } from "@/data/video-reviews";

const SOUND_EVENT = "angara-review-sound"; // tells the other review videos to go quiet

export function VideoComponentTestimonials({
  source_mp4,
  source_webm,
  autoPlay = true,
  loop = true,
  muted = true,
  width = "504",
  height = "896",
  poster,
  cues = [],
}: VideoCopmpnent & { cues?: Cue[] }) {
  const id = useId();
  const vid = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false); // sources are added the first time it comes near the screen
  const [onScreen, setOnScreen] = useState(false);
  const [soundOn, setSoundOn] = useState(!autoPlay && !muted);
  const [time, setTime] = useState(0);

  // Load a little before it scrolls in.
  useEffect(() => {
    const el = containerRef.current;
    if (!el || loaded) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoaded(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [loaded]);

  // Play only while mostly on screen (this also picks the visible card in a swipe row).
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !autoPlay) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), {
      threshold: 0.6,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [autoPlay]);

  useEffect(() => {
    const video = vid.current;
    if (!video || !autoPlay || !loaded) return;
    if (onScreen) {
      // Set muted on the DOM node itself: React does not keep the `muted` prop in sync,
      // and browsers only allow autoplay when the video is really muted.
      video.muted = !soundOn;
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [onScreen, loaded, autoPlay, soundOn]);

  // When another review turns its sound on, this one goes quiet.
  useEffect(() => {
    const onOther = (e: Event) => {
      if ((e as CustomEvent<string>).detail === id) return;
      const video = vid.current;
      if (!video) return;
      video.muted = true;
      setSoundOn(false);
      if (!autoPlay) video.pause();
    };
    window.addEventListener(SOUND_EVENT, onOther);
    return () => window.removeEventListener(SOUND_EVENT, onOther);
  }, [id, autoPlay]);

  const turnSoundOn = async () => {
    const video = vid.current;
    if (!video) return;
    if (!loaded) setLoaded(true);
    window.dispatchEvent(new CustomEvent(SOUND_EVENT, { detail: id }));
    video.muted = false;
    setSoundOn(true);
    video.currentTime = 0;
    try {
      await video.play();
    } catch {}
  };

  const handleTap = async () => {
    const video = vid.current;
    if (!video) return;
    if (!soundOn) return turnSoundOn();
    try {
      if (video.paused) await video.play();
      else video.pause();
    } catch {}
  };

  const cue = cues.find(([a, b]) => time >= a && time < b);

  return (
    <div ref={containerRef} className="relative overflow-hidden rounded-2xl">
      <video
        ref={vid}
        width={width}
        height={height}
        preload={loaded ? "auto" : "none"}
        loop={loop}
        muted={!soundOn}
        className="block w-full h-auto"
        poster={poster}
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onClick={handleTap}
      >
        {loaded && (
          <>
            <source src={source_webm} type="video/webm" />
            <source src={source_mp4} type="video/mp4" />
          </>
        )}
      </video>

      {/* Captions */}
      {cue && isPlaying && (
        <p className="pointer-events-none absolute inset-x-3 bottom-14 z-10 text-center">
          <span className="box-decoration-clone rounded-md bg-black/65 px-2 py-1 text-sm md:text-base font-semibold leading-relaxed text-white">
            {cue[2]}
          </span>
        </p>
      )}

      {/* Sound pill: muted autoplay -> tap for sound; with sound -> tap to mute */}
      {autoPlay && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (soundOn) {
              const v = vid.current;
              if (v) v.muted = true;
              setSoundOn(false);
            } else turnSoundOn();
          }}
          className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-white/90 px-3 py-1.5 text-xs md:text-sm font-semibold text-[#010611] shadow-card backdrop-blur"
          aria-label={soundOn ? "Mute" : "Turn sound on"}
        >
          {soundOn ? (
            <Volume2 className="size-4 text-primary" aria-hidden />
          ) : (
            <VolumeX className="size-4 text-primary" aria-hidden />
          )}
          {soundOn ? "Sound on" : "Tap for sound"}
        </button>
      )}

      {/* Play button: only for videos that do not autoplay */}
      {!autoPlay && !isPlaying && (
        <button
          type="button"
          onClick={handleTap}
          className="absolute top-1/2 left-1/2 z-10 h-24 w-24 -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform duration-500 hover:scale-110 md:h-32 md:w-32"
          aria-label="Play video"
        >
          <Image alt="" src={PlayIcon} />
        </button>
      )}
    </div>
  );
}
