import { Main, About, Projects, Contact } from "@/versions/v1/components/sections";
import { ScrollTop } from "@/versions/v1/components/shared";

export default function V1Page() {
  return (
    <main id="content" tabIndex={-1} className="scroll-mt-24 focus:outline-none">
      <Main />
      <About />
      <Projects />
      <Contact />
      <ScrollTop />
    </main>
  );
}
