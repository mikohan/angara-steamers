// Captions for the video reviews, from the customers' own words (transcribed Dec 16, 2026).
// Videos autoplay muted, so these captions are how people "hear" the review.
// Each cue: [start second, end second, text].
export type Cue = [number, number, string];

export type VideoReview = { mp4: string; webm: string; cues: Cue[] };

export const VIDEO_REVIEWS: VideoReview[] = [
  {
    mp4: "/videos/rev1_720.mp4",
    webm: "/videos/rev1_720.webm",
    cues: [
      [0.0, 2.19, "I want to thank you for"],
      [2.19, 4.01, "the service that you provided"],
      [4.01, 5.47, "look at this couch"],
      [5.47, 6.56, "it's all dirty"],
      [7.44, 9.21, "it's super clean and then there's"],
      [9.21, 10.39, "another small one here"],
      [10.39, 12.16, "I want to thank you very"],
      [12.16, 13.04, "much for your"],
      [13.04, 14.48, "service, thank you."],
    ],
  },
  {
    mp4: "/videos/rev2_720.mp4",
    webm: "/videos/rev2_720.webm",
    cues: [
      [0.0, 2.5, "Shout out to Angara Cleaning"],
      [2.5, 5.0, "came through, did the couch."],
      [5.0, 8.0, "Great service, great clean, smells wonderful."],
      [8.0, 9.6, "It looks brand new."],
      [9.6, 12.0, "It looks like when I first"],
      [12.0, 14.0, "unwrapped it. I love it."],
      [14.0, 16.0, "Thank you so, so much."],
    ],
  },
  {
    mp4: "/videos/rev3_720.mp4",
    webm: "/videos/rev3_720.webm",
    cues: [
      [0.0, 2.43, "I just want to say thanks"],
      [2.43, 3.64, "to Angara Cleaning"],
      [3.64, 6.88, "they did a great job on my couches."],
      [6.88, 8.34, "They were professional"],
      [8.34, 10.77, "clean, left it all great"],
      [10.77, 12.72, "awesome jobs, highly recommended."],
    ],
  },
];
