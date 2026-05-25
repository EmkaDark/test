import { type FC } from "react";
import styles from "./Container.module.scss";
import { type Children } from "../../types/types";
const Container: FC<Children> = ({ children }) => {
  return <div className={styles.container}>{children}</div>;
};

export default Container;
