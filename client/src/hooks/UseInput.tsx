import { useState, type ChangeEvent } from "react";
const useInput = () => {
  const [value, setValue] = useState("");
  const changeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  return {
    value,
    changeHandler,
  };
};

export default useInput;
