function Toggle({ isActive }) {
  // The toggle looks different depending on isActive
  return (
    <div className={isActive ? "toggle on" : "toggle off"}>
      <div className="knob"></div>
    </div>
  );
}

export default Toggle;
