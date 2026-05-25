import Container from "./components/Container/Container";
import Heading from "./components/Heading/Header";
import Table from "./components/Table/Table";
import Button from "./components/UI/Button/Button";
import Layout from "./components/Layout/Layout";
import Modal from "./components/UI/Modal/Modal";
import { useAppDispatch, useAppSelector } from "./store/hooks/hooks";
import { open } from "./store/slices/modalSLice";
import { useEffect, useState } from "react";
import { getData } from "./store/slices/dataSlice";
import ErrorHandler from "./components/UI/Error/ErrorHandler";
function App() {
  const { isOpen } = useAppSelector((store) => store.modal);
  const [err, setErr] = useState<string>("");
  const dispatch = useAppDispatch();
  const openHandler = () => {
    dispatch(open());
  };

  useEffect(() => {
    dispatch(getData())
      .unwrap()
      .catch((err) => {
        setErr(err);
      });
  }, [dispatch]);
  return (
    <Layout>
      <Container>
        <Heading></Heading>
        <Button onClick={openHandler} text="Добавить работу"></Button>
        <Table></Table>
        {err && <ErrorHandler error={err} />}
      </Container>
      {isOpen && <Modal></Modal>}
    </Layout>
  );
}

export default App;
