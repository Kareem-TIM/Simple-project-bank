function Deposite({ amount, setAmount, balance, setBalance, setTransactions }) {
  function deposit() {
    const value = Number(amount);

    if (amount === "" || !Number.isFinite(value) || value <= 0) {
      alert("Enter a valid amount");
      return;
    }

    setBalance(balance + value);
    setTransactions((previousTransactions) => [
      {
        id: Date.now(),
        type: "Deposit",
        amount: value,
      },
      ...previousTransactions,
    ]);

    setAmount("");
  }

  return <button onClick={deposit}>Deposit</button>;
}

export default Deposite;