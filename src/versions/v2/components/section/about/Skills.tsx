import { backEnd, frontEnd, graphics, toolsTech } from "@/versions/v2/constants"
import type { SkillsAndTechProps } from "@/versions/v2/types"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/versions/v2/components/ui/tabs"

const groups: { value: string; label: string; items: SkillsAndTechProps[] }[] = [
  { value: "frontend", label: "FRONTEND", items: frontEnd },
  { value: "backend", label: "BACKEND", items: backEnd },
  { value: "graphics", label: "GRAPHICS", items: graphics },
  { value: "tools", label: "TOOLS", items: toolsTech },
]

const Skills = () => {
  return (
    <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
      <h3 className="mb-4 text-center font-robotoSlab text-2xl font-medium text-white sm:text-3xl">
        Skills and Technologies
      </h3>

      <div className="flex w-full items-start justify-center">
        <div className="w-full md:w-2/3">
          <Tabs defaultValue="frontend">
            <TabsList
              aria-label="Skill categories"
              className="grid h-auto w-full grid-cols-4 gap-1 bg-moon p-1 font-robotoSlab font-bold tracking-wider"
            >
              {groups.map((g) => (
                <TabsTrigger
                  key={g.value}
                  value={g.value}
                  className="h-auto rounded-none px-1 py-2 text-[10px] uppercase tracking-wide text-lightWhite/80 transition-colors hover:text-sun focus-visible:ring-sun focus-visible:ring-offset-moon data-[state=active]:bg-sun data-[state=active]:text-moon data-[state=active]:shadow-none xs:text-xs sm:px-3 sm:text-sm"
                >
                  {g.label}
                </TabsTrigger>
              ))}
            </TabsList>

            <div className="min-h-[280px] duration-300 ease-in">
              {groups.map((g) => (
                <TabsContent key={g.value} value={g.value} className="outline-none">
                  <div className="py-4">
                    <div className="grid grid-cols-12 gap-4 sm:gap-6">
                      {g.items.map((data) => (
                        <div
                          key={data.title}
                          className="group col-span-4 flex flex-col items-center justify-start gap-y-2 md:col-span-3 xl:col-span-2"
                        >
                          <div
                            aria-hidden="true"
                            className="flex h-[50px] w-[50px] items-center justify-center transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110"
                          >
                            {data.icon}
                          </div>
                          <p className="w-full break-words text-center text-xs font-medium leading-tight text-sun sm:text-sm">
                            {data.title}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              ))}
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  )
}

export default Skills
