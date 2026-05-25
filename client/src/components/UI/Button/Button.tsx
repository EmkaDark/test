import { type FC } from "react";
import type { IButtonProps } from "../../../types/types";
import styles from "./Button.module.scss";
const Button: FC<IButtonProps> = ({ text, onClick }) => {
  return (
    <button className={styles.button} onClick={onClick}>
      {text}
    </button>
  );
};

export default Button;
