const FoundersLI = ({ name, title, credential }) => {
  // const {name, title, qual} = props
  return (
    <li>
      <h3>
        {name}: {title}
      </h3>
      <p>{credential}</p>
    </li>
  );
};

export default FoundersLI;
