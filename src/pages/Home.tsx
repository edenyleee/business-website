import { Hero, Feature1, Feature2, Feature3 } from "../sections";

const Home = () => (
  <main className="relative">
    <section className="xl:padding-l wide:padding-r padding-b">
      <Hero />
    </section>
    <section className="padding">
      <Feature1 />
    </section>
    <section className="padding">
      <Feature2 />
    </section>
    <section className="padding">
      <Feature3 />
    </section>
  </main>
);

export default Home;
