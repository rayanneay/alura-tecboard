import "./list.style.css";

// Lista de opções (<select>). Agora recebe as opções por props e é
// "controlado": o valor vem do estado do formulário (value + onChange).
export function List({ options = [], ...props }) {
  return (
    <select className="list-form" {...props}>
      <option value="">Selecione um tema</option>
      {options.map((option) => (
        // "key" ajuda o React a identificar cada item da lista.
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
