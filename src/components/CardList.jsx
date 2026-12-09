import Card from "./Card.jsx";

function CardList({ extensions }) {
  return (
    <div className="card-list">
      {extensions.map((extension) => (
        <Card
          key={extension.id}
          logo={extension.logo}
          name={extension.name}
          description={extension.description}
          isActive={extension.isActive}
        />
      ))}
    </div>
  );
}

export default CardList;
