function Toggle({ isActive, onChange }) {
  // The toggle looks different depending on isActive.
  // Clicking it hands back the opposite value.
  return (
    <button
      type="button"
      className={isActive ? "toggle on" : "toggle off"}
      onClick={() => onChange(!isActive)}
      aria-label="Turn this extension on or off"
    >
      <div className="knob"></div>
    </button>
  );
}

export default Toggle;
