import { Routes, Route } from "react-router-dom";
import { Shell } from "./components/layout/Layout";
import { Preloader } from "./components/ui/Preloader";
import { useLenis } from "./hooks/useLenis";
import Home from "./pages/Home";
import Historia from "./pages/Historia";
import ListaDeEspera from "./pages/ListaDeEspera";
import NotFound from "./pages/NotFound";

export default function App() {
  useLenis();
  return (
    <>
      <Preloader />
      <Routes>
        <Route element={<Shell />}>
          <Route index element={<Home />} />
          <Route path="historia" element={<Historia />} />
          <Route path="lista-de-espera" element={<ListaDeEspera />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
