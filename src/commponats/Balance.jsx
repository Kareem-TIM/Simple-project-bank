function Balance({ balance }) {
  return (
    <div className="balance-card">
      <h2>Current Balance</h2>
      <h1>{balance.toLocaleString()} EGP</h1>
    </div>
  );
}

export default Balance;
