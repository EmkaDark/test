import { type FC } from "react";
import styles from "./ErrorHandler.module.scss";
interface IErrorProps {
  error: string;
}

const ErrorHandler: FC<IErrorProps> = ({ error }) => {
  return <span className={styles.error}>{error}</span>;
};

export default ErrorHandler;
