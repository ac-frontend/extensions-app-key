import { useState } from "react";
import Button from "./Button.jsx";

function ExtensionForm({ onAdd }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isActive, setIsActive] = useState(true);

  function handleSubmit(event) {
    event.preventDefault();
    onAdd({ name, description, isActive });
    setName("");
    setDescription("");
    setIsActive(true);
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <label>
        Name
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
      </label>
      <label>
        Description
        <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} required />
      </label>
      <label className="check">
        <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
        Active
      </label>
      <Button text="Add extension" className="btn selected" />
    </form>
  );
}

export default ExtensionForm;
