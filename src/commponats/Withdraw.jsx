function Withdraw({ amount, setAmount, balance, setBalance, setTransactions }) {
  function withdraw() {
    const value = Number(amount);

    if (amount === "" || value <= 0) {
      alert("Enter a valid amount");
      return;
    }

    if (value > balance) {
      alert("Insufficient balance!");
      return;
    }

    setBalance(balance - value);
    setTransactions((previousTransactions) => [
      {
        id: Date.now(),
        type: "Withdraw",
        amount: value,
      },
      ...previousTransactions,
    ]);

    setAmount("");
  }

  return <button onClick={withdraw}>Withdraw</button>;
}

export default Withdraw;
