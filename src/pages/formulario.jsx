import NavBar from "../components/NavBar";
import PageWrapper from "../components/PageWrapper";
import Footer from "../components/Footer";
import Div from "../components/Div";
import { toast } from "react-toastify";
import validator from "validator";
import { useState } from "react";
import { useNavigate } from "react-router-dom";



export default function Formulario() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (nome.trim().length < 3) {
      toast.error("Nome deve ter no mínimo 3 caracteres!");
      return;
    }

    if (!validator.isEmail(email)) {
      toast.error("E-mail inválido!");
      return;
    }

    if (!validator.isNumeric(cpf) || cpf.length !== 11) {
      toast.error("CPF inválido!");
      return;
    }

    if (!validator.isLength(password, { min: 6 })) {
      toast.error("Senha deve ter no mínimo 6 caracteres!");
      return;
    }

    setNome("");
    setEmail("");
    setCpf("");
    setPassword("");

    toast.success("Formulário enviado com sucesso!");
    setTimeout(() => {
    navigate("/");
  }, 2000);
  }

  const inputStyle = {
    margin: "10px",
    padding: "8px",
    borderRadius: "5px",
  };

  

  return (
    <PageWrapper>
      <NavBar />
      <Div>
        <form onSubmit={handleSubmit}>
          <h1>Formulário</h1>
          <p>
            Esta é a página de formulário de inscrição para o 
            Ciclo de Palestras.
          </p>

          <label htmlFor="nome">Nome</label>
          <input
            id="nome"
            type="text"
            placeholder="nome"
            style={inputStyle}
            onChange={(e) => setNome(e.target.value)}
          />

          <br />

          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            type="email"
            placeholder="email"
            style={inputStyle}
            onChange={(e) => setEmail(e.target.value)}
          />

          <br />

          <label htmlFor="cpf">CPF</label>
          <input
            id="cpf"
            type="text"
            placeholder="cpf"
            style={inputStyle}
            onChange={(e) => setCpf(e.target.value)}
          />

          <br />

          <label htmlFor="password">Senha</label>
          <input
            id="password"
            type="password"
            placeholder="senha"
            style={inputStyle}
            onChange={(e) => setPassword(e.target.value)}
          />

          <br />

          <button type="submit" style={inputStyle}>
            Enviar
          </button>
        </form>
      </Div>
      <Footer />
    </PageWrapper>
  );
}
