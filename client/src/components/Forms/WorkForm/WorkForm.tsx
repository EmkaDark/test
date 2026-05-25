import React, { useState } from "react";
import Input from "../../UI/Input/Input";
import styles from "./WorkForm.module.scss";
import Button from "../../UI/Button/Button";
import useInput from "../../../hooks/UseInput";
import { useAppDispatch } from "../../../store/hooks/hooks";
import { close } from "../../../store/slices/modalSLice";
import { postData } from "../../../store/slices/dataSlice";
import ErrorHandler from "../../UI/Error/ErrorHandler";
const WorkForm = () => {
  const [error, setError] = useState<string>("");
  const name = useInput();
  const volume = useInput();
  const date = useInput();
  const initials = useInput();
  const dispatch = useAppDispatch();
  const clickHandler = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    if (!name.value || !date.value || !initials.value || !volume.value) {
      setError("Не все даные заполнены");
      return;
    }

    dispatch(
      postData({
        name: name.value,
        volume: Number(volume.value),
        initials: initials.value,
        date: date.value,
      }),
    )
      .unwrap()
      .then(() => {
        dispatch(close());
      })
      .catch((err) => {
        setError(err);
      });
  };
  return (
    <div className={styles.work_frame}>
      <h4 className={styles.header}>Добавление работы</h4>
      <form className={styles.form} onSubmit={(e) => clickHandler(e)}>
        <div className={styles.input_content}>
          <span>Наименование работ</span>
          <Input
            value={name.value}
            onChange={name.changeHandler}
            placeholder="Монтаж опалубки"
          ></Input>
        </div>
        <div className={styles.input_content}>
          <span>
            Объем м<sup>2</sup>
          </span>
          <Input
            type="number"
            value={volume.value}
            onChange={volume.changeHandler}
            placeholder="24"
          ></Input>
        </div>
        <div className={styles.input_content}>
          <span>Дата выполнения</span>
          <Input
            type="date"
            value={date.value}
            onChange={date.changeHandler}
            placeholder="dd.mm.yyyy"
          ></Input>
        </div>
        <div className={styles.input_content}>
          <span>ФИО</span>
          <Input
            value={initials.value}
            onChange={initials.changeHandler}
            placeholder="Коротков Евгений Короткович"
          ></Input>
        </div>
        {error && <ErrorHandler error={error} />}
        <Button text="Добавить"></Button>
      </form>
    </div>
  );
};

export default WorkForm;
