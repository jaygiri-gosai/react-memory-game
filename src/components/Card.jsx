export default function Card({ card, send }) {
  return (
    <div className="card" onClick={() => send(card.id)}>
      <div className="imageContainer">
        <img src={card.image_url} />
      </div>
      <p className="title">{card.name}</p>
    </div>
  );
}
