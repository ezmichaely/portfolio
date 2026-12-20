import { projectsData } from "@/versions/v2/constants";
import ProjectCard from "@/versions/v2/components/shared/ProjectCard/ProjectCard";
import ImageGallery from "@/versions/v2/components/shared/ImageGallery/ImageGallery";
import { Section, SectionTitle } from "@/versions/v2/components/ui/section";

const heading =
  "relative w-fit py-1 px-0 font-markpro text-2xl uppercase leading-none text-mirage-dark after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-right after:scale-x-100 after:bg-mirage-dark after:content-['']";

export default function Projects() {
  return (
    <Section
      id="projects"
      className="bg-accent py-16"
      contentClassName="mb-12 lg:mb-0"
    >
      <SectionTitle className="uppercase text-blues-dark">Projects</SectionTitle>

      <div className="flex w-full flex-col items-start justify-start gap-y-3">
        <h3 className={heading}>WEB DEVELOPMENT</h3>
        <div className="grid w-full gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projectsData.map((data) => (
            <ProjectCard key={data.key} details={data} />
          ))}
        </div>
      </div>

      <div className="flex w-full flex-col items-start justify-start gap-y-3">
        <h3 className={heading}>Graphics Design</h3>
        <div className="w-full bg-blues-dark p-4">
          <ImageGallery />
        </div>
      </div>
    </Section>
  );
}
