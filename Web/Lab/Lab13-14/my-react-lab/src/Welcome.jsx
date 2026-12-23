function Welcome(props) {
  return (
    <div>
      <h2>Welcome Message</h2>
      {props.children}
    </div>
  );
}

export default Welcome;
