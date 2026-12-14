function StatCards({ total, pending, accepted, rejected }) {
  const cards = [
    { title: "Toplam Başvuru", value: total, icon: "▤", color: "purple" },
    { title: "Bekleyen", value: pending, icon: "◷", color: "orange" },
    { title: "Olumlu Dönüş", value: accepted, icon: "✓", color: "green" },
    { title: "Olumsuz Dönüş", value: rejected, icon: "×", color: "red" },
  ];

  return (
    <section className="stats-grid">
      {cards.map((card) => (
        <div className="stat-card" key={card.title}>
          <div className={`stat-icon ${card.color}`}>{card.icon}</div>
          <p>{card.title}</p>
          <h2>{card.value}</h2>
        </div>
      ))}
    </section>
  );
}

export default StatCards;