import Header from "../UI/organisms/Header/Header";
import Footer from "../UI/organisms/Footer/Footer";

const Layout = ({ children }) => {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
};

export default Layout