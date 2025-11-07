function Greeting(prop) {
  return <h2>Hello, {prop.name}!</h2>;
}

function PropsDemo() {
  return (
    <div>
      <Greeting name="Venki" />
      <Greeting name="Ravi" />
    </div>
  );
}

export default PropsDemo