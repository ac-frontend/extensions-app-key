import Toggle from "./Toggle.jsx";
import Button from "./Button.jsx";

function Card({ id, logo, name, description, isActive, onRemove, onUpdate }) {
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
        <Button text="Remove" className="btn remove-btn" onClick={() => onRemove(id)} />
        <Toggle isActive={isActive} onChange={(checked) => onUpdate(id, checked)} />
      </div>
    </div>
  );
}

export default Card;
