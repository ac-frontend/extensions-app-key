import { useState, useEffect } from "react";
import NavBar from "./components/NavBar.jsx";
import Button from "./components/Button.jsx";
import ExtensionForm from "./components/ExtensionForm.jsx";
import CardList from "./components/CardList.jsx";
import "./App.css";

const API_URL = "https://raw.githubusercontent.com/ac-frontend/extensions-app-instructions/main/version-3/data.json";

function App() {
  const [extensions, setExtensions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    async function loadExtensions() {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Request failed");
        const data = await response.json();
        setExtensions(data);
      } catch (err) {
        setError("Could not load extensions. Please try again.");
      }
      setLoading(false);
    }
    loadExtensions();
  }, []);

  function toggleTheme() {
    setTheme(theme === "dark" ? "light" : "dark");
  }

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
    <div className={`app ${theme}`}>
      <NavBar theme={theme} onToggleTheme={toggleTheme} />
      <main className="page">
        <div className="page-top">
          <h1>Extensions List</h1>
          <div className="filters">
            <Button text="All" className={filter === "all" ? "btn selected" : "btn"} onClick={() => setFilter("all")} />
            <Button text="Active" className={filter === "active" ? "btn selected" : "btn"} onClick={() => setFilter("active")} />
            <Button text="Inactive" className={filter === "inactive" ? "btn selected" : "btn"} onClick={() => setFilter("inactive")} />
          </div>
        </div>
        {loading && <p className="message">Loading...</p>}
        {error && <p className="error">{error}</p>}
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
