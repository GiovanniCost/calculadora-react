import { InputContainer } from "./stlyle";

const Input = ({value,...props}) => {
  return (
    <InputContainer>
      <input {...props} value = {value} disabled/>  
    </InputContainer>
  );
}

export default Input;