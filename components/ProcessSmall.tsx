import DoneIcone from "@/public/oldMedia/couch/done.svg";
import Image from "next/image";
import { CERTIFIED, PROMISE_FIXED_PRICE, PROMISE_PAY_AFTER, PROMISE_RECLEAN } from "@/data/brand";
export const ProcessSmall = () => (
  <div className="flex flex-col gap-8 md:gap-16 pb-8 md:pb-16 md:max-w-3xl md:items-center">
    <h2 className="mt-8 text-3xl md:text-[2.5rem] leading-[1.15] font-gradient font-blauerSemibold text-center tracking-tight text-balance">
      How we clean your couch:
    </h2>
    <ul className="text-xl md:text-2xl font-blauerMedium text-couchBlue flex flex-col gap-4">
      <li className="flex gap-2 items-center">
        <Image alt="done icon" src={DoneIcone} height={24} width={24} />
        <div>Every stain treated first</div>
      </li>
      <li className="flex gap-2 items-center">
        <Image alt="done icon" src={DoneIcone} height={24} width={24} />
        <div>Non-toxic shampoo scrubbed in</div>
      </li>
      <li className="flex gap-2 items-center">
        <Image alt="done icon" src={DoneIcone} height={24} width={24} />
        <div>Rinsed and pulled out with a top-tier pro machine</div>
      </li>
      <li className="flex gap-2 items-center">
        <Image alt="done icon" src={DoneIcone} height={24} width={24} />
        <div>Seats, cushions, back and sides</div>
      </li>
      <li className="flex gap-2 items-center">
        <Image alt="done icon" src={DoneIcone} height={24} width={24} />
        <div>
          {CERTIFIED}
        </div>
      </li>
    </ul>
    <p className="font-gradinet text-center text-xl md:text-3xl tracking-tight font-blauerMedium">
      {PROMISE_FIXED_PRICE} {PROMISE_PAY_AFTER} {PROMISE_RECLEAN}
    </p>
  </div>
);
