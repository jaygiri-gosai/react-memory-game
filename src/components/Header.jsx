export default function Header({ best, current }) {
  return (
    <section className="header">
      <div className="title">
        <h1>Pokémon Memory Game</h1>
      </div>
      <div className="score">
        <div className="current">
          <label>Current Score: </label>
          <span>{current}</span>
        </div>
        <div className="best">
          <label>Best Score: </label>
          <span>{best}</span>
        </div>
      </div>
    </section>
  );
}
