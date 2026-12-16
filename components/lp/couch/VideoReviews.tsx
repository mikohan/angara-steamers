import { jobsDoneLine } from "@/lib/jobs-count";
// TEMPORARY COPY for the couch landing page only (/lp/couch-cleaning-los-angeles).
// Copied from components/oldComponents/VideoReviews.tsx on Dec 4, 2026, then fixed: 16 px side margin on phones,
// smaller gaps, no borders. The original block and the main page are untouched.
import { VideoComponentTestimonials } from "@/components/oldComponents/VideoComponentTestimonials";
import Test3Poster from "@/public/oldMedia/couch/test3.jpg";
import Test2Poster from "@/public/oldMedia/couch/test2.jpg";
import Test1Poster from "@/public/oldMedia/couch/test1.jpg";

export const VideoReviews = () => {
  return (
    <div>
      <div className="mx-auto max-w-6xl px-4">
        {/* Vertical flex for all boxes on the page. */}
        <div className="flex flex-col">
          <h2 className="heading-h2">
            What people say about us
          </h2>
          <h3 className="heading-h3 mt-2">
            {jobsDoneLine()}
          </h3>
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
            </div>
            <div className="w-[70%] shrink-0 snap-center md:w-auto md:max-w-[23%]">
              <VideoComponentTestimonials
                source_mp4="/videos/rev3.mp4"
                source_webm="/videos/rev3.webm"
                autoPlay={false}
                muted={false}
                poster={Test3Poster.src}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
