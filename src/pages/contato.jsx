import NavBar from "../components/NavBar";
import PageWrapper from "../components/PageWrapper";
import Footer from "../components/Footer";
import Div from "../components/Div";
import { MdAlternateEmail } from "react-icons/md";
import { FaPhoneVolume } from "react-icons/fa6";
import { BiSolidInstitution } from "react-icons/bi";
import { TbClockHour2 } from "react-icons/tb";

export default function Contato() {
  const css = {
    marginRight: "8px"
  }

  return (
      <PageWrapper>
        <NavBar />
          <Div>
          <h1>Contato</h1>
          <p>Para dúvidas, sugestões ou informações sobre o Ciclo de 
            Palestras, entre em contato com nossa equipe:</p>

           <p><MdAlternateEmail
          style={css} 
          /> E-mail: contato.palestras@universidadepublica.edu.br</p>

          <p><FaPhoneVolume 
          style={css}
          /> Telefone: (21) 90000-0000</p>
          <p><BiSolidInstitution 
          style={css}
          /> Endereço: Universidade Pública — Departamento de Extensão</p>
            <p>Acadêmica Avenida Universitária, 1234 — Bloco B, Sala 204, Rio de Janeiro – RJ</p>

          <p><TbClockHour2 
          style={css}
          /> Horário de Atendimento:</p>
          <p>Segunda a Sexta — 9h às 17h</p>
          </Div>
        <Footer />
      </PageWrapper>
  );
};
