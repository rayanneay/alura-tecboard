// ============================================================
// FORMULÁRIO: serve para CRIAR e também para EDITAR um evento
// ------------------------------------------------------------
// Ele não sabe nada de API. Só junta o que foi digitado e entrega para
// quem o usa através da prop `onSubmit` (quem decide o que fazer é o App).
// Isso é "separação de responsabilidades".
// ============================================================
import { useState } from "react";
import "./eventForm.style.css";
import { FormTitle } from "../FormTitle";
import { InputField } from "../InputField";
import { Label } from "../Label";
import { FormField } from "../FormField";
import { Button } from "../Button";
import { List } from "../List";
import { THEMES } from "../../themes";

const EMPTY = { name: "", date: "", theme: "" };

// eventToEdit: se vier preenchido, o formulário está em modo edição.
// Dica: o App passa uma "key" diferente a cada evento editado; isso faz
// o React recriar o formulário e o useState abaixo pegar o valor novo.
export function CreateEventForm({ onSubmit, eventToEdit, onCancel }) {
  // Estado local do formulário: o que está digitado agora.
  const [form, setForm] = useState(eventToEdit ?? EMPTY);
  const [error, setError] = useState(null);
  const isEditing = Boolean(eventToEdit);

  // Um único handler para todos os campos: usa o "name" do input
  // para saber qual propriedade do objeto atualizar.
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault(); // impede o navegador de recarregar a página
    setError(null);
    try {
      await onSubmit(form); // o App chama a API (via hook)
      setForm(EMPTY); // limpa o formulário se deu certo
    } catch (err) {
      setError(err.message); // mostra a mensagem que veio da API
    }
  }

  return (
    <form className="event-form" onSubmit={handleSubmit}>
      <FormTitle>
        {isEditing ? "Editando o evento:" : "Preencha para criar o evento:"}
      </FormTitle>
      <div className="fields">
        <FormField>
          <Label htmlFor="eventName">Nome do evento:</Label>
          <InputField
            type="text"
            id="eventName"
            name="name"
            placeholder="Summer dev hits"
            value={form.name}
            onChange={handleChange}
          />
        </FormField>
        <FormField>
          <Label htmlFor="eventDate">Data do evento:</Label>
          <InputField
            type="date"
            id="eventDate"
            name="date"
            value={form.date}
            onChange={handleChange}
          />
        </FormField>
        <FormField>
          <Label htmlFor="eventTheme">Tema do evento:</Label>
          <List
            id="eventTheme"
            name="theme"
            options={THEMES}
            value={form.theme}
            onChange={handleChange}
          />
        </FormField>
      </div>
      {error && <p className="form-error">{error}</p>}
      <div className="actions">
        <Button type="submit">{isEditing ? "Salvar alterações" : "Criar evento"}</Button>
        {isEditing && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancelar
          </Button>
        )}
      </div>
    </form>
  );
}
