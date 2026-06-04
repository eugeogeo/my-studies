import type { ComponentType } from "react";
import { BubbleSortPage } from "./pages/ordenacao/BubbleSort";
import { InsertSortPage } from "./pages/ordenacao/InsertSort";
import { SelectionSortPage } from "./pages/ordenacao/SelectionSort";

export type TopicPage = ComponentType;

export type Topic = {
  title: string;
  page: TopicPage;
};

export type Group = {
  key: string;
  title: string;
  description: string;
  badge?: string;
  topics: Topic[];
};

export const topicGroups: Group[] = [
  {
    key: "ordenacao",
    title: "Ordenação",
    description: "Algoritmos básicos para organizar sequências de dados.",
    topics: [
      {
        title: "Bubble sort",
        page: BubbleSortPage,
      },
      {
        title: "Selection sort",
        page: SelectionSortPage,
      },
      {
        title: "Insertion sort",
        page: InsertSortPage,
      },
    ],
  },
];
