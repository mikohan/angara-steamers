import { jobsDoneLine } from "@/lib/jobs-count";
// Copy for the new couch shampoo landing pages only (/lp/sofa-couch-shampoo and its video version).
// Made on Dec 9, 2026 so the existing landing pages and the main page stay untouched.
// Copied from components/lp/couch/VideoReviews.tsx, with optional text settings added.
import { VideoComponentTestimonials } from "@/components/oldComponents/VideoComponentTestimonials";
import Test3Poster from "@/public/oldMedia/couch/test3.jpg";
import Test2Poster from "@/public/oldMedia/couch/test2.jpg";
import Test1Poster from "@/public/oldMedia/couch/test1.jpg";

// title, subtitle: the block's own header when omitted; null hides the line.
// captions: one line under each video, in the customer's words.
export const VideoReviews = ({
  title = "What people say about us",
  subtitle = jobsDoneLine(),
  captions = [],
}: {
  title?: string | null;
  subtitle?: string | null;
  captions?: string[];
} = {}) => {
  const caption = (i: number) =>
    captions[i] ? (
      <p className="mt-3 text-center text-sm font-medium text-muted">
        “{captions[i]}”
      </p>
    ) : null;
  return (
    <div>
      <div className="mx-auto max-w-6xl px-4">
        {/* Vertical flex for all boxes on the page. */}
        <div className="flex flex-col">
          {title && <h2 className="heading-h2">{title}</h2>}
          {subtitle && <h3 className="heading-h3 mt-2">{subtitle}</h3>}
          {/* Common container */}
          <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 pt-8 md:mx-0 md:justify-center md:gap-8 md:overflow-visible md:px-0 md:pt-12">
            <div className="w-[70%] shrink-0 snap-center md:w-auto md:max-w-[23%]">
              <VideoComponentTestimonials
                source_mp4="/videos/rev1.mp4"
                source_webm="/videos/rev1.webm"
                autoPlay={false}
                muted={false}
                poster={Test1Poster.src}
              />
              {caption(0)}
            </div>

            <div className="w-[70%] shrink-0 snap-center md:w-auto md:max-w-[23%]">
              <VideoComponentTestimonials
                loop={false}
                source_mp4="/videos/rev2.mp4"
                source_webm="/videos/rev2.webm"
                autoPlay={false}
                muted={false}
                poster={Test2Poster.src}
              />
              {caption(1)}
            </div>
            <div className="w-[70%] shrink-0 snap-center md:w-auto md:max-w-[23%]">
              <VideoComponentTestimonials
                source_mp4="/videos/rev3.mp4"
                source_webm="/videos/rev3.webm"
                autoPlay={false}
                muted={false}
                poster={Test3Poster.src}
              />
              {caption(2)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
