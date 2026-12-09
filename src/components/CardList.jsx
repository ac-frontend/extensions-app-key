import Card from "./Card.jsx";

function CardList({ extensions, onRemove, onUpdate }) {
  return (
    <div className="card-list">
      {extensions.map((extension) => (
        <Card
          key={extension.id}
          id={extension.id}
          logo={extension.logo}
          name={extension.name}
          description={extension.description}
          isActive={extension.isActive}
          onRemove={onRemove}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
}

export default CardList;
