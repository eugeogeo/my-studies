import { TopicPageTemplate } from "../../components/TopicPageTemplate";

export function SelectionSortPage() {
  return (
    <TopicPageTemplate
      topicTitle="Selection sort"
      overview="Seleciona o menor elemento de cada rodada e o posiciona no início da lista."
      highlights={[
        "Ajuda a visualizar a busca pelo menor elemento em cada passagem.",
        "É útil para comparar estratégia de escolha com outros algoritmos de ordenação.",
      ]}
      nextStep="Experimente acompanhar a posição do menor valor a cada rodada para fixar o raciocínio do algoritmo."
    />
  );
}
