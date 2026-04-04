import { ReactNode, Children, isValidElement } from "react";
import { Fragment } from "react/jsx-runtime";

// Isso é um utilitário simples para dividir um array em pedaços menores de tamanho fixo.
export function chunkArray<T>(array: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}


export function countActionNodes(node: ReactNode): number {
  return Children.toArray(node).reduce<number>((count, child) => {
    if (
      isValidElement<{ children?: ReactNode }>(child) &&
      child.type === Fragment
    ) {
      return count + countActionNodes(child.props.children);
    }

    return count + 1;
  }, 0);
}