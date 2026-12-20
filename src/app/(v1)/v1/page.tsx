import { Main, About, Projects, Contact } from "@/versions/v1/components/sections";
import { ScrollTop } from "@/versions/v1/components/shared";

export default function V1Page() {
  return (
    <main>
      <Main />
      <About />
      <Projects />
      <Contact />
      <ScrollTop />
    </main>
  );
}
