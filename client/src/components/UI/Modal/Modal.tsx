import styles from "./Modal.module.scss";
import WorkForm from "../../Forms/WorkForm/WorkForm";
import { useAppDispatch } from "../../../store/hooks/hooks";
import { close } from "../../../store/slices/modalSLice";
const Modal = () => {
  const dispatch = useAppDispatch();

  const closeHandler = () => {
    dispatch(close());
  };
  return (
    <div className={styles.modal}>
      <button className={styles.close_button} onClick={closeHandler}></button>
      <WorkForm></WorkForm>
    </div>
  );
};

export default Modal;
