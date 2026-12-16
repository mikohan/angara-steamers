import { Tag } from "@/components/oldComponents/Tag";
import { VideoComponentTestimonials } from "./VideoComponentTestimonials";
import { jobsDoneLine } from "@/lib/jobs-count";
import Test3Poster from "@/public/oldMedia/couch/test3.jpg";
import Test2Poster from "@/public/oldMedia/couch/test2.jpg";
import Test1Poster from "@/public/oldMedia/couch/test1.jpg";
import { VIDEO_REVIEWS } from "@/data/video-reviews";

export const VideoReviews = () => {
  return (
    <div>
      <div className="container px-8 mx-auto">
        {/* Vertical flex for all boxes on the page. */}
        <div className="flex flex-col justify-center items-center mt-8">
          <Tag text="Safe for Pets and Children" className="hidden md:block" />
          <h2 className="text-3xl md:text-[2.5rem] leading-[1.15] font-gradient font-blauerSemibold text-center text-balance">
            What people say about us
          </h2>
          <h3 className="heading-sub text-center mt-2">
            {jobsDoneLine()}
          </h3>
          {/* Common container */}
          {/* Phones: swipe row, the next video peeks in. Desktop: 3 in a row. */}
          <div className="-mx-8 flex w-[calc(100%+4rem)] snap-x snap-mandatory gap-4 overflow-x-auto px-8 pb-4 pt-10 md:mx-0 md:w-full md:justify-center md:gap-8 md:overflow-visible md:px-0 md:pt-16">
            <div className="w-[70%] shrink-0 snap-center md:w-auto md:max-w-[23%]">
              <VideoComponentTestimonials
                source_mp4={VIDEO_REVIEWS[0].mp4}
                source_webm={VIDEO_REVIEWS[0].webm}
                cues={VIDEO_REVIEWS[0].cues}
                poster={Test1Poster.src}
              />
            </div>

            <div className="w-[70%] shrink-0 snap-center md:w-auto md:max-w-[23%]">
              <VideoComponentTestimonials
                source_mp4={VIDEO_REVIEWS[1].mp4}
                source_webm={VIDEO_REVIEWS[1].webm}
                cues={VIDEO_REVIEWS[1].cues}
                poster={Test2Poster.src}
              />
            </div>
            <div className="w-[70%] shrink-0 snap-center md:w-auto md:max-w-[23%]">
              <VideoComponentTestimonials
                source_mp4={VIDEO_REVIEWS[2].mp4}
                source_webm={VIDEO_REVIEWS[2].webm}
                cues={VIDEO_REVIEWS[2].cues}
                poster={Test3Poster.src}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
