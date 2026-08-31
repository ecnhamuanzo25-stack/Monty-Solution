import { describe, expect, it } from "vitest";

function toggleItem(current: string[], item: string) {
  return current.includes(item) ? current.filter((value) => value !== item) : [...current, item];
}

function addUnique(current: string[], item: string) {
  return current.includes(item) ? current : [...current, item];
}

describe("interações da seleção Monty Solution", () => {
  it("adiciona e remove produtos dos favoritos", () => {
    expect(toggleItem([], "sofa-elegance")).toEqual(["sofa-elegance"]);
    expect(toggleItem(["sofa-elegance"], "sofa-elegance")).toEqual([]);
  });

  it("não duplica peças ao adicionar à seleção", () => {
    expect(addUnique(["cama-nova"], "cama-nova")).toEqual(["cama-nova"]);
    expect(addUnique(["cama-nova"], "sofa-terra")).toEqual(["cama-nova", "sofa-terra"]);
  });
});
