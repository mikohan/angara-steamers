import Image from "next/image";
import DoneIcon from "@/public/oldMedia/couch/done.svg";
import ShieldIcon from "@/public/oldMedia/couch/sheild.svg";
import WalletdIcon from "@/public/oldMedia/couch/wallet.svg";
import { Tag } from "@/components/oldComponents/Tag";
import ReviewsMeImage from "@/public/oldMedia/couch/me-rewiew-cropped-small.png";
import { jobsDoneLine } from "@/lib/jobs-count";
import { PROMISE_RECLEAN } from "@/data/brand";

export const WhyUs = () => {
  return (
    <div className="container px-6 mx-auto">
      {/* Vertical flex for all boxes on the page. */}
      <div className="flex flex-col justify-center items-center mt-8">
        <Tag text="Safe for Pets and Children" />
        <h2 className="mt-12 heading-h2  text-center">Why us</h2>
        <h3 className="heading-sub text-center mt-2">
          {jobsDoneLine()}
        </h3>
        {/* Box for bulleted list */}
        <div className="md:flex md:flex-row md:gap-16 md:mt-16 max-w-5xl">
          {/* Box for each bullet header and box */}
          <div className="flex flex-col gap-2 items-center justify-center mt-8">
            <div className="inline-flex gap-4 items-center">
              <Image alt="Done icon" src={DoneIcon} height={24} width={24} />
              <h3 className="font-blauerMedium text-xl text-couchDarkBlue font-gradient">
                Pay After You See It
              </h3>
            </div>
            <p className="font-blauerRegular text-couchShadow">
              You know the full price before we come. You pay after you see the
              result.
            </p>
          </div>
          {/* Box for each bullet header and box */}
          <div className="flex flex-col gap-2 items-center justify-center mt-8">
            <div className="inline-flex gap-4 items-center">
              <Image
                alt="Shield icon"
                src={ShieldIcon}
                height={24}
                width={24}
              />
              <h3 className="font-blauerMedium text-xl text-couchDarkBlue font-gradient">
                Safe for Kids & Pets
              </h3>
            </div>
            <p className="font-blauerRegular text-couchShadow tracking-tight">
              Non-toxic shampoo, safe as dish soap. Kids and pets can sit on it
              once it is dry.
            </p>
          </div>
          {/* Box for each bullet header and box */}
          <div className="flex flex-col gap-2 items-center justify-center mt-8 ">
            <div className="inline-flex gap-4 items-center">
              <Image
                alt="Wallet icon"
                src={WalletdIcon}
                height={24}
                width={24}
              />
              <h3 className=" text-xl">Free Re-clean</h3>
            </div>
            <p className="font-blauerRegular text-couchShadow tracking-tight">
              {PROMISE_RECLEAN}
            </p>
          </div>
        </div>
        <div className="mt-16 md:mt-32 max-w-5xl bg-primary/10 rounded-2xl">
          <Image
            priority
            fetchPriority="high"
            src={ReviewsMeImage}
            alt="Reviews"
            width={690}
            height={466}
            sizes="(min-width: 1280px) 690px, (min-width: 460px) 90vw, 690px"
          />
        </div>
      </div>
    </div>
  );
};
