import "./button.style.css";

// Botão reutilizável. O "...props" repassa tudo que vier (type, onClick,
// disabled...) para o <button> de verdade. Por padrão ele é "submit",
// que é o comportamento normal de um botão dentro de <form>.
export function Button({ children, variant = "primary", ...props }) {
  return (
    <button className={`button button--${variant}`} {...props}>
      {children}
    </button>
  );
}
