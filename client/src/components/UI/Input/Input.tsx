import { type FC } from "react";
import styles from "./Input.module.scss";
import type { IInputProps } from "../../../types/types";
const Input: FC<IInputProps> = ({ type, ...props }) => {
  return (
    <input
      {...props}
      type={type ? type : "text"}
      className={styles.input}
    ></input>
  );
};

export default Input;
