"use client"
import React from "react"
import { motion } from "framer-motion"
import { ShieldCheck, Leaf, MapPin, Clock, Award, MessageCircle, Wallet } from "lucide-react"
import { CERTIFIED, INSURED } from "@/data/brand"
import { cn } from "@/lib/utils"

const ADVANTAGES = [
  { icon: ShieldCheck, text: INSURED },
  { icon: Award, text: CERTIFIED },
  { icon: Wallet, text: "Pay After You See It" },
  { icon: MessageCircle, text: "We Answer in Seconds, Day or Night" },
  { icon: Clock, text: "Exact Arrival Time" },
  { icon: Leaf, text: "Non-Toxic Shampoo" },
  { icon: MapPin, text: "All of Los Angeles County" },
]
interface Props {
  className?: string
}

export const LogoTicker = ({ className }: Props) => {
  return (
    <div className={cn(className, "flex items-center overflow-hidden")}>
      <div className="container mx-auto">
        <div className="flex overflow-hidden mask-[linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
          <motion.div
            className="flex flex-none items-center gap-12 pr-12"
            animate={{
              x: "-50%",
            }}
            transition={{
              duration: 25, // Adjusted speed for text readability
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {/* Double the array for seamless infinite looping */}
            {[...ADVANTAGES, ...ADVANTAGES].map((advantage, index) => {
              const Icon = advantage.icon
              return (
                <div
                  key={index}
                  className="group flex flex-none items-center gap-3 px-4"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100/50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-lg font-semibold tracking-wide text-foreground/70 uppercase md:text-base">
                    {advantage.text}
                  </span>
                </div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
