import { TopicPageTemplate } from "../../components/TopicPageTemplate";

export function InsertSortPage() {
  return (
    <TopicPageTemplate
      topicTitle="Insertion sort"
      overview="Constrói a ordenação aos poucos, inserindo cada item na posição correta."
      highlights={[
        "É parecido com organizar cartas na mão: cada novo item entra no lugar certo.",
        "Costuma ser fácil de acompanhar visualmente em listas pequenas ou quase ordenadas.",
      ]}
      nextStep="Tente observar como a parte já ordenada cresce a cada nova inserção."
    />
  );
}
