import { Tag } from "@/components/oldComponents/Tag";
import { VideoComponentTestimonials } from "./VideoComponentTestimonials";
import { jobsDoneLine } from "@/lib/jobs-count";
import Test3Poster from "@/public/oldMedia/couch/test3.jpg";
import Test2Poster from "@/public/oldMedia/couch/test2.jpg";
import Test1Poster from "@/public/oldMedia/couch/test1.jpg";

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
          <div className="flex flex-col md:flex-row gap-8 pt-16 justify-center">
            <div className="md:max-w-[23%]">
              <VideoComponentTestimonials
                source_mp4="/videos/rev1.mp4"
                source_webm="/videos/rev1.webm"
                autoPlay={false}
                muted={false}
                poster={Test1Poster.src}
              />
            </div>

            <div className="md:max-w-[23%]">
              <VideoComponentTestimonials
                loop={false}
                source_mp4="/videos/rev2.mp4"
                source_webm="/videos/rev2.webm"
                autoPlay={false}
                muted={false}
                poster={Test2Poster.src}
              />
            </div>
            <div className="md:max-w-[23%]">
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
