import Header from "../UI/organisms/Header/Header";
import Footer from "../UI/organisms/Footer/Footer";
import { useEffect } from "react";

const Layout = ({ children }) => {
  useEffect(() => {
    window.scrollTo(0,0);
  }, [])
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
};

export default Layout