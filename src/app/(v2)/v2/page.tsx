import { Main, About, Projects, Contact } from "@/versions/v2/components/sections";
import { ScrollTop } from "@/versions/v2/components/shared";

export default function Page() {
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
