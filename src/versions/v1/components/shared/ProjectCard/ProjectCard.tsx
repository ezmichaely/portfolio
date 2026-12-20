import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/versions/v1/constants";
import { Card } from "@/versions/v1/components/ui/card";
import { Badge } from "@/versions/v1/components/ui/badge";
import { buttonVariants } from "@/versions/v1/components/ui/button";

export default function ProjectCard({ details }: { details: Project }) {
  return (
    <Card>
      <div className="flex w-full flex-col items-stretch justify-start gap-4">
        <div className="relative flex h-[250px] min-w-full items-center justify-center overflow-hidden border border-blues-dark bg-blues-dark shadow-lg">
          <Image src={details.img} alt={details.name} className="object-contain" />
          <div className="absolute bottom-0 left-0 z-20 w-full bg-blues-dark p-3">
            <h4 className="font-inter text-4xl font-bold text-white">{details.name}</h4>
          </div>
        </div>

        <div className="flex grow flex-col items-start justify-end gap-y-6 text-mirage-dark lg:gap-y-4">
          <div className="flex min-h-[120px] grow flex-col items-start justify-start gap-y-2">
            <p className="font-inter text-base text-mirage-dark">{details.desc}</p>
          </div>

          <div className="flex w-full flex-col items-start justify-end gap-y-6">
            <div className="flex flex-row items-start justify-start gap-x-2">
              {details.url && (
                <Link href={details.url} target="_blank" className={buttonVariants({ variant: "live" })}>
                  LIVE SITE
                </Link>
              )}
              {details.github && (
                <Link href={details.github} target="_blank" className={buttonVariants({ variant: "outline" })}>
                  GITHUB
                </Link>
              )}
            </div>

            <div className="w-full">
              <h5 className="font-markpro text-sm uppercase text-blues-dark">TECH USED:</h5>
              <div className="mt-2 flex flex-row flex-wrap items-start justify-start gap-2">
                {details.stack.map((data) => (
                  <Badge key={data}>{data}</Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
