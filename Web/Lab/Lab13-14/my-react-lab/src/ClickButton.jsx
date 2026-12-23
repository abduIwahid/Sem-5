function ClickButton() {
  function handleClick() {
    alert("Button was clicked!");
  }

  return (
    <div>
      <h2>Event Handling</h2>
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
}

export default ClickButton;
