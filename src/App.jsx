import Balance from "./components/Balance";
import "./App.css";

function App() {
<>
  <header>
    <h2>Simple Bank</h2>
    <p>Welcome back, Kareem</p>
  </header>

  <Balance />

  <section className="transactions">
    <h2>Recent Transactions</h2>
    <p>No transactions yet.</p>
  </section>
</>;
}

export default App;
