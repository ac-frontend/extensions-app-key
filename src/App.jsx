import data from "./data.js";
import CardList from "./components/CardList.jsx";
import "./App.css";

function App() {
  return (
    <div className="app">
      <main className="page">
        <h1>Extensions List</h1>
        <CardList extensions={data} />
      </main>
    </div>
  );
}

export default App;
