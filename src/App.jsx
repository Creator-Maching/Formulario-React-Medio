import { Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Formulario from "./pages/formulario";
import Sobre from "./pages/sobre";
import Contato from "./pages/contato";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  return (
    <>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/formulario" element={<Formulario />} />
      <Route path="/sobre" element={<Sobre />} />
      <Route path="/contato" element={<Contato />} />
    </Routes>
    <ToastContainer />
    </>
  );
}
