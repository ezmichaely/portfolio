import { projectsData } from "@/versions/v1/constants";
import { ProjectCard } from "@/versions/v1/components/shared";

export default function Projects() {
  return (
    <section id="projects" className="w-screen bg-accent py-16 lg:min-h-[calc(100vh_-_96px)]">
      <div className="mx-auto mb-12 flex w-full max-w-screen-2xl flex-col items-center justify-start gap-y-6 px-6 duration-200 ease-linear lg:mb-0 lg:gap-y-16 lg:px-14">
        <div className="flex flex-col justify-center gap-8 text-center font-markpro text-5xl font-bold lg:text-6xl">
          <h1 className="uppercase text-blues-dark">Projects</h1>
        </div>

        <div className="flex w-full flex-col items-start justify-start gap-y-3">
          <h3 className="relative w-fit px-0 py-1 font-markpro text-2xl uppercase leading-none text-mirage-dark after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-right after:scale-x-100 after:bg-mirage-dark after:content-['']">
            WEB DEVELOPMENT
          </h3>
          <div className="grid w-full gap-4 md:grid-cols-2 lg:grid-cols-3">
            {projectsData.map((data) => (
              <ProjectCard key={data.key} details={data} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
