import NavBar from "../components/NavBar";
import PageWrapper from "../components/PageWrapper";
import Footer from "../components/Footer";
import Div from "../components/Div";

export default function Home() {
  return (
    <PageWrapper>
      <NavBar />
      <Div>
        <h1>Círculo de Palestras na Universidade Pública de Educação Ambiental</h1>
        <p>
          O círculo de palestras realizado na universidade pública tem 
          como objetivo promover a conscientização ambiental e estimular o
          debate crítico entre estudantes, pesquisadores e a comunidade.
          Reunindo especialistas de diferentes áreas, o evento aborda temas
          como preservação dos ecossistemas, impactos das mudanças climáticas,
          gestão de resíduos, políticas ambientais e práticas sustentáveis no
          cotidiano. Além de ampliar o conhecimento científico, o ciclo de
          conversas incentiva a participação ativa dos jovens na construção de
          soluções e na defesa de políticas públicas que garantam um futuro
          mais equilibrado e responsável para o planeta.
        </p>
      </Div>

      <Footer />
    </PageWrapper>
  );
}
