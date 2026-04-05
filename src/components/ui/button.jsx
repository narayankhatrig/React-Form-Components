//functional component -> starts with capital letter
const Button = ({ onClick}) => {
  return (
    <div>
      <button onClick={onClick}>Click me</button>
    </div>   
  );
};

export default Button;