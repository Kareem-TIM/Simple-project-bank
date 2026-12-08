import { useState } from "react";

import "./App.css";
import BankActions from "./commponats/BankActions";
import Balance from "./commponats/Balance";
import Transactions from "./commponats/Transactions";

function App() {
  const [balance, setBalance] = useState(5000);
  const [transactions, setTransactions] = useState([]);

  return (
    <>
      <header>
        <h2>Simple Bank</h2>
        <p>Welcome back, Kareem</p>
      </header>

      <Balance balance={balance} />
      <BankActions
        balance={balance}
        setBalance={setBalance}
        setTransactions={setTransactions}
      />
      <Transactions transactions={transactions} />
    </>
  );
}

export default App;
