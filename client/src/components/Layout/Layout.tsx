import { type FC } from "react";
import Header from "./Header/Header";
import Main from "./Main/Main";
import Footer from "./Footer/Footer";
import type { Children } from "../../types/types";
import styles from "./Layout.module.scss";

const Layout: FC<Children> = ({ children }) => {
  return (
    <div className={styles.layout}>
      <Header></Header>
      <Main>{children}</Main>
      <Footer></Footer>
    </div>
  );
};

export default Layout;
