import { projectsData } from "@/versions/v1/constants";
import { ImageGallery, ProjectCard } from "@/versions/v1/components/shared";
import { Section, SectionTitle } from "@/versions/v1/components/ui/section";

export default function Projects() {
  return (
    <Section id="projects" className="bg-accent py-16 lg:py-24" contentClassName="gap-y-10 lg:gap-y-16">
      <SectionTitle className="text-blues-dark">Projects</SectionTitle>

      <div className="flex w-full flex-col items-start justify-start gap-y-6">
        <h3 className="relative w-fit pb-1 font-markpro text-xl uppercase leading-none text-mirage-dark after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-mirage-dark sm:text-2xl">
          Web Development
        </h3>
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projectsData.map((data) => (
            <ProjectCard key={data.key} details={data} />
          ))}
        </div>
      </div>

      <div className="flex w-full flex-col items-start justify-start gap-y-6">
        <h3 className="relative w-fit pb-1 font-markpro text-xl uppercase leading-none text-mirage-dark after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-mirage-dark sm:text-2xl">
          Graphics Design
        </h3>
        <div className="w-full rounded-xl bg-blues-dark p-4 sm:p-6">
          <ImageGallery />
        </div>
      </div>
    </Section>
  );
}
