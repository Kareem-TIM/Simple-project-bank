function Transactions({ transactions }) {
  return (
    <section className="transactions">
      <h2>Recent Transactions</h2>
      {transactions.length === 0 ? (
        <p>No transactions yet.</p>
      ) : (
        <ul>
          {transactions.map((transaction) => (
            <li key={transaction.id}>
              {transaction.type}: {transaction.amount.toLocaleString()} EGP
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Transactions;