import { type FC } from "react";
import type { Children } from "../../../types/types";
import styles from "./Main.module.scss";
const Main: FC<Children> = ({ children }) => {
  return <main className={styles.main}>{children}</main>;
};

export default Main;
