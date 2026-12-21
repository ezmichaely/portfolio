import Link from "next/link";
import Image from "next/image";
import { TbBrandGithub, TbExternalLink } from "react-icons/tb";
import type { Project } from "@/versions/v1/constants";
import { Card } from "@/versions/v1/components/ui/card";
import { Badge } from "@/versions/v1/components/ui/badge";
import { buttonVariants } from "@/versions/v1/components/ui/button";

export default function ProjectCard({ details }: { details: Project }) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden p-0 transition-shadow duration-300 hover:shadow-xl">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-blues-dark">
        <Image
          src={details.img}
          alt={`${details.name} project screenshot`}
          fill
          sizes="(min-width: 1024px) 500px, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-blues-dark via-blues-dark/80 to-transparent p-4 pt-12">
          <h4 className="font-markpro text-2xl font-bold leading-tight text-white">{details.name}</h4>
        </div>
      </div>

      <div className="flex grow flex-col gap-5 p-5">
        <p className="grow font-inter text-base leading-relaxed text-mirage-dark/80">{details.desc}</p>

        <div className="flex flex-wrap items-center gap-2">
          {details.url && (
            <Link
              href={details.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${details.name} live site`}
              className={buttonVariants({ variant: "live" })}
            >
              <TbExternalLink aria-hidden="true" className="text-base" />
              Live site
            </Link>
          )}
          {details.github && (
            <Link
              href={details.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${details.name} source code on GitHub`}
              className={buttonVariants({ variant: "outline" })}
            >
              <TbBrandGithub aria-hidden="true" className="text-base" />
              GitHub
            </Link>
          )}
        </div>

        <div className="border-t border-blues-light/20 pt-4">
          <h5 className="font-markpro text-sm uppercase tracking-widest text-blues-dark/70">Tech used</h5>
          <div className="mt-2 flex flex-row flex-wrap items-start justify-start gap-1.5">
            {details.stack.map((data) => (
              <Badge key={data}>{data}</Badge>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
