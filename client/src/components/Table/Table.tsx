import styles from "./Table.module.scss";
import { useAppSelector } from "../../store/hooks/hooks";
const Table = () => {
  const { data } = useAppSelector((state) => state.data);

  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <td>Наименование</td>
          <td>
            Объем m<sup>2</sup>
          </td>
          <td>Дата выполнения</td>
          <td>ФИО</td>
        </tr>
      </thead>
      <tbody>
        {data &&
          data.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.volume}</td>
              <td>{new Date(item.date).toLocaleDateString("ru-RU")}</td>
              <td>{item.initials}</td>
            </tr>
          ))}
      </tbody>
    </table>
  );
};

export default Table;
