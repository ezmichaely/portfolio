import { backEnd, frontEnd, graphics, toolsTech } from "@/versions/v3/constants"
import type { SkillsAndTechProps } from "@/versions/v3/types"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/versions/v3/components/ui/tabs"

const groups: { value: string; label: string; items: SkillsAndTechProps[] }[] = [
  { value: "frontend", label: "FRONTEND", items: frontEnd },
  { value: "backend", label: "BACKEND", items: backEnd },
  { value: "graphics", label: "GRAPHICS", items: graphics },
  { value: "tools", label: "TOOLS", items: toolsTech },
]

const Skills = () => {
  return (
    <div className="mx-auto w-full max-w-screen-2xl px-4 lg:px-8">
      <h3 className="mb-4 text-center font-robotoSlab text-3xl font-medium text-white">
        Skills and Technologies
      </h3>

      <div className="flex w-full items-start justify-center">
        <div className="w-full md:w-2/3">
          <Tabs defaultValue="frontend" className="col-span-2">
            <TabsList className="grid w-full grid-cols-4 bg-moon font-robotoSlab font-bold tracking-wider">
              {groups.map((g) => (
                <TabsTrigger key={g.value} value={g.value}>{g.label}</TabsTrigger>
              ))}
            </TabsList>

            <div className="min-h-[280px] duration-300 ease-in">
              {groups.map((g) => (
                <TabsContent key={g.value} value={g.value}>
                  <div className="col-span-8 py-4 lg:col-span-4">
                    <div className="grid grid-cols-12 gap-6">
                      {g.items.map((data) => (
                        <div key={data.title}
                          className="col-span-4 flex flex-col items-center justify-start gap-y-2 md:col-span-3 xl:col-span-2">
                          {data.icon}
                          <p className="w-full text-center font-medium text-sun">{data.title}</p>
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
