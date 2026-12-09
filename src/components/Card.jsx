import Toggle from "./Toggle.jsx";

function Card({ logo, name, description, isActive }) {
  return (
    <div className="card">
      <div className="card-header">
        <img src={logo} alt="" />
        <div>
          <h2>{name}</h2>
          <p>{description}</p>
        </div>
      </div>
      <div className="card-actions">
        <Toggle isActive={isActive} />
      </div>
    </div>
  );
}

export default Card;
