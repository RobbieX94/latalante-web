import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { ScrollManager } from "./ScrollManager";
import { RouteFade } from "./RouteFade";
import { ScrollProgress } from "../ui/ScrollProgress";

/** App shell: persistent chrome (nav/footer/progress) around the routed page. */
export function Shell() {
  return (
    <>
      <ScrollProgress />
      <ScrollManager />
      <Nav />
      <main id="top">
        <RouteFade />
      </main>
      <Footer />
    </>
  );
}
