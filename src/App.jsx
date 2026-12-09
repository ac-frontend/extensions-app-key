import data from "./data.js";
import "./App.css";

function App() {
  return (
    <div className="app">
      <main className="page">
        <h1>Extensions List</h1>
        <div className="card-list">
          {/* Make one card for every extension in the data.
              The key tells React which card is which. */}
          {data.map((extension) => {
            return (
              <div className="card" key={extension.id}>
                <div className="card-header">
                  <img src={extension.logo} alt="" />
                  <div>
                    <h2>{extension.name}</h2>
                    <p>{extension.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}

export default App;
