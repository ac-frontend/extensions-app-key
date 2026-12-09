import data from "./data.js";
import "./App.css";

function App() {
  // Get the first extension from the data array
  const extension = data[0];

  return (
    <div className="app">
      <main className="page">
        <h1>Extensions List</h1>
        {/* One card: logo, name and description come from the data */}
        <div className="card">
          <div className="card-header">
            <img src={extension.logo} alt="" />
            <div>
              <h2>{extension.name}</h2>
              <p>{extension.description}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
