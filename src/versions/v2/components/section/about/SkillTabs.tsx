"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/versions/v2/components/ui/tabs"
import { Stagger, StaggerItem } from "@/versions/v2/components/common/motion/Stagger"
import { cn } from "@/versions/v2/lib/utils"
import type { SkillGroupProps } from "@/versions/v2/types"

const SkillTabs = ({ groups }: { groups: SkillGroupProps[] }) => {
  const [active, setActive] = useState(groups[0]?.value ?? "frontend")

  return (
    <Tabs value={active} onValueChange={setActive} className="w-full">
      <TabsList
        aria-label="Skill categories"
        className="mx-auto grid h-auto w-full max-w-2xl grid-cols-3 gap-1.5 rounded-2xl border border-white/10 bg-moon/70 p-1.5 font-robotoSlab backdrop-blur-sm"
      >
        {groups.map((group) => (
          <TabsTrigger
            key={group.value}
            value={group.value}
            className="group relative h-auto rounded-xl bg-transparent px-2 py-2.5 text-[10px] font-bold uppercase tracking-wider text-lightWhite/70 shadow-none transition-colors hover:text-sun focus-visible:ring-2 focus-visible:ring-sun focus-visible:ring-offset-2 focus-visible:ring-offset-moon data-[state=active]:bg-transparent data-[state=active]:text-moon data-[state=active]:shadow-none xs:text-[11px] sm:px-3 sm:text-xs"
          >
            {active === group.value && (
              <motion.span
                aria-hidden="true"
                layoutId="skills-tab-pill"
                className="absolute inset-0 rounded-xl bg-sun shadow-[0_6px_20px_-6px_rgba(252,238,10,0.6)]"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative z-10 flex items-center justify-center gap-1.5">
              {group.label}
              <span
                className={cn(
                  "hidden rounded-full px-1.5 py-0.5 text-[9px] xs:inline font-bold leading-none transition-colors",
                  active === group.value
                    ? "bg-moon/15 text-moon"
                    : "bg-white/10 text-lightWhite/60 group-hover:text-sun"
                )}
              >
                {group.items.length}
              </span>
            </span>
          </TabsTrigger>
        ))}
      </TabsList>

      <div className="min-h-[280px]">
        {groups.map((group) => (
          <TabsContent
            key={group.value}
            value={group.value}
            className="mt-0 outline-none focus-visible:outline-none"
          >
            <Stagger
              className="grid grid-cols-3 gap-2.5 pt-5 xs:grid-cols-4 sm:gap-3 md:grid-cols-5 lg:grid-cols-6"
              stagger={0.045}
              amount={0.05}
            >
              {group.items.map((data) => (
                <StaggerItem key={data.title} className="group h-full">
                  <div className="flex h-full flex-col items-center gap-2 rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-2.5 transition-[transform,border-color,box-shadow] duration-300 group-hover:-translate-y-1 group-hover:border-sun/60 group-hover:shadow-[0_14px_32px_-14px_rgba(252,238,10,0.55)] sm:p-3">
                    <div
                      aria-hidden="true"
                      className="flex h-12 w-12 items-center justify-center transition-transform duration-300 group-hover:scale-110 sm:h-14 sm:w-14"
                    >
                      {data.icon}
                    </div>
                    <p className="line-clamp-2 min-h-[2.2em] w-full text-center text-[10px] font-medium leading-tight text-lightWhite/85 transition-colors group-hover:text-sun sm:text-xs">
                      {data.title}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </TabsContent>
        ))}
      </div>
    </Tabs>
  )
}

export default SkillTabs
