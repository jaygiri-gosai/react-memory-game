import Card from "./Card.jsx";
export default function CardGrid({ cards, click }) {
  return (
    <>
      <div className="cardGrid">
        {cards.map((card) => (
          <Card key={card.id} card={card} send={click} />
        ))}
      </div>
    </>
  );
}
