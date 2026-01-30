import "./index.css";

function App() {
  return (
    <div className="container">
      <h1>Finance Dashboard</h1>

      <form className="stock-form">
        <input type="text" placeholder="AAPL" />
        <input type="number" placeholder="2" />
        <input type="number" placeholder="123.99" />
        <button type="button">Add Stock</button>
      </form>

      <div className="stock-list">
        <h2>Stock List</h2>
        <p>No stocks added yet.</p>
      </div>
    </div>
  );
}

export default App;
