
import { Services } from "./Services";
import { Projects } from "./Projects";
import { Hero } from "./Hero";
import { NavBar } from "./NavBar";

export const Home = () => {

  return (
    <div>
      <section>
        <NavBar />
      </section>
      <section>
        <Hero />
      </section>
      <section>
        <Projects />
        <Services />
      </section>
    </div>
  )
}