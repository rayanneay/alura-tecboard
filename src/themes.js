// Temas disponíveis para os eventos. Fica num arquivo separado porque é
// usado em mais de um lugar (formulário e lista).
export const THEMES = [
  { value: "front-end", label: "Front-end" },
  { value: "back-end", label: "Back-end" },
  { value: "devops", label: "DevOps" },
  { value: "inteligencia-artificial", label: "Inteligência Artificial" },
  { value: "data-science", label: "Data Science" },
  { value: "cloud", label: "Cloud" },
];

export function themeLabel(value) {
  return THEMES.find((t) => t.value === value)?.label ?? value;
}
