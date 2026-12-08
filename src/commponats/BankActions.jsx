import { useState } from "react";
import Deposite from "./Deposite";
import Withdraw from "./Withdraw";

function BankActions({ balance, setBalance, setTransactions }) {
  const [amount, setAmount] = useState("");

  return (
    <div className="actions">
      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <Deposite
        amount={amount}
        balance={balance}
        setAmount={setAmount}
        setBalance={setBalance}
        setTransactions={setTransactions}
      />
      <Withdraw
        amount={amount}
        balance={balance}
        setAmount={setAmount}
        setBalance={setBalance}
        setTransactions={setTransactions}
      />
    </div>
  );
}

export default BankActions;
