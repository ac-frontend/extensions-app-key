import { useState } from "react";
import data from "./data.js";
import Button from "./components/Button.jsx";
import ExtensionForm from "./components/ExtensionForm.jsx";
import CardList from "./components/CardList.jsx";
import "./App.css";

function App() {
  const [extensions, setExtensions] = useState(data);
  const [filter, setFilter] = useState("all");

  function removeExtension(id) {
    setExtensions(extensions.filter((extension) => extension.id !== id));
  }

  function updateExtension(id, newIsActive) {
    setExtensions(
      extensions.map((extension) =>
        extension.id === id ? { ...extension, isActive: newIsActive } : extension
      )
    );
  }

  function addExtension(newExtension) {
    setExtensions([
      ...extensions,
      { ...newExtension, id: Date.now(), logo: "./assets/logo.svg" },
    ]);
  }

  const filteredExtensions = extensions.filter((extension) => {
    if (filter === "active") return extension.isActive;
    if (filter === "inactive") return !extension.isActive;
    return true;
  });

  return (
    <div className="app">
      <main className="page">
        <div className="page-top">
          <h1>Extensions List</h1>
          <div className="filters">
            <Button text="All" className={filter === "all" ? "btn selected" : "btn"} onClick={() => setFilter("all")} />
            <Button text="Active" className={filter === "active" ? "btn selected" : "btn"} onClick={() => setFilter("active")} />
            <Button text="Inactive" className={filter === "inactive" ? "btn selected" : "btn"} onClick={() => setFilter("inactive")} />
          </div>
        </div>
        <ExtensionForm onAdd={addExtension} />
        <CardList
          extensions={filteredExtensions}
          onRemove={removeExtension}
          onUpdate={updateExtension}
        />
      </main>
    </div>
  );
}

export default App;
