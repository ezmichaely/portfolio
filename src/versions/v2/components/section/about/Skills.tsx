import { backEnd, frontEnd, graphics, toolsTech } from "@/versions/v2/constants"
import type { SkillGroupProps } from "@/versions/v2/types"
import SkillTabs from "@/versions/v2/components/section/about/SkillTabs"
import Reveal from "@/versions/v2/components/common/motion/Reveal"

const groups: SkillGroupProps[] = [
  { value: "frontend", label: "Frontend", items: frontEnd },
  { value: "backend", label: "Backend", items: backEnd },
  { value: "graphics", label: "Graphics", items: graphics },
  { value: "tools", label: "Tools", items: toolsTech },
]

const totalSkills = groups.reduce((total, group) => total + group.items.length, 0)

const Skills = () => {
  return (
    <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-moon/80 via-moon/60 to-darkBlue/60 p-4 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] backdrop-blur-sm sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-sun/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-10 h-52 w-52 rounded-full bg-lightBlue/40 blur-3xl"
        />

        <div className="relative">
          <Reveal className="mb-6 text-center sm:mb-8">
            <p className="font-robotoSlab text-[11px] font-semibold uppercase tracking-[0.35em] text-sun/90">
              My arsenal
            </p>
            <h3 className="mt-2 font-robotoSlab text-2xl font-bold text-white sm:text-3xl">
              Skills &amp; Technologies
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-lightWhite/70">
              {totalSkills} technologies across four disciplines &mdash; pick a category and dive in.
            </p>
          </Reveal>

          <SkillTabs groups={groups} />
        </div>
      </div>
    </div>
  )
}

export default Skills
