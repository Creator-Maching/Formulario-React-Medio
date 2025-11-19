import NavBar from "../components/NavBar";
import PageWrapper from "../components/PageWrapper";
import Footer from "../components/Footer";
import Div from "../components/Div";

export default function Sobre() {
  return (
    <PageWrapper>
      <NavBar />
       <Div>
          <h1>Sobre o Ciclo de Palestras</h1>
          <p>O Ciclo de Palestras da Universidade Pública é uma iniciativa 
          acadêmica dedicada à promoção do conhecimento, da reflexão crítica
          e do diálogo entre estudantes, pesquisadores, docentes e a 
          comunidade externa. O evento reúne especialistas de diversas
          áreas para discutir temas relacionados ao meio ambiente, sustent
          abilidade, políticas públicas, avanços científicos e desafios con
          temporâneos.</p>

          <p>Seu objetivo principal é proporcionar um espaço acessível e
            democrático de aprendizado, fortalecendo a formação intelectual 
            dos participantes e incentivando a participação ativa em debates
            que impactam diretamente a sociedade. Mais do que disseminar 
            informações, o projeto busca estimular a consciência ambiental,
            o pensamento interdisciplinar e a construção colaborativa de 
            soluções para um futuro mais equilibrado e responsável.</p>
          <p>As incrições vão do dia 10 de novembro há 13 de dezembro as
            palestras começam no dia 15 de janeiro e vão até o dia 29 de janeiro.
          </p>
       </Div>
      <Footer />
    </PageWrapper>
);
};
