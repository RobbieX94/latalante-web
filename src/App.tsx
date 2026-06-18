import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { ScrollManager } from "./components/layout/ScrollManager";
import { useLenis } from "./hooks/useLenis";
import Home from "./pages/Home";
import Historia from "./pages/Historia";
import ListaDeEspera from "./pages/ListaDeEspera";
import NotFound from "./pages/NotFound";

export default function App() {
  useLenis();
  return (
    <>
      <ScrollManager />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/historia" element={<Historia />} />
          <Route path="/lista-de-espera" element={<ListaDeEspera />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </>
  );
}
