"use client";

import Image from "next/image";
import { paper_plane } from "@/versions/v2/assets/images";
import { Button } from "@/versions/v2/components/ui/button";

const label = "font-inter text-lg font-bold text-mirage-dark";
const field =
  "w-full rounded-lg border-2 border-blues-light font-markpro font-medium text-mirage-dark caret-blues-light outline-none focus:border-blues-light focus:ring-0";

export default function ContactForm() {
  return (
    <div className="flex w-full flex-col items-start justify-start gap-y-6 rounded-xl border-4 border-blues-light bg-accent p-5 lg:w-1/2">
      <div className="flex flex-row items-center justify-start gap-x-4 font-markpro text-3xl font-bold text-mirage-dark lg:gap-x-5 lg:text-4xl">
        <h1>Send me a message</h1>
        <Image src={paper_plane} alt="paper plane" height={32} />
      </div>

      <div className="m-0 block w-full p-0">
        <label className={label}>Full Name</label>
        <input type="text" className={field} />
      </div>

      <div className="m-0 block w-full p-0">
        <label className={label}>Email Address</label>
        <input type="text" className={field} />
      </div>

      <div className="m-0 block w-full p-0">
        <label className={label}>Message</label>
        <textarea className={`${field} h-36 resize-y`}></textarea>
      </div>

      <div className="m-0 block w-full p-0">
        <Button variant="submit"> SUBMIT </Button>
      </div>
    </div>
  );
}
