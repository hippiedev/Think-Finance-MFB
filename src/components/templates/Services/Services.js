import Layout from "../../hoc/Layout";
import LoanApplication from "../../UI/organisms/LoanApplication/LoanApplication";
import TopSection from "../../UI/organisms/ServicesTopSection/TopSection";
import styles from "./Services.module.css";

const Services = () => {
  return (
    <Layout>
      <div className={styles.Services}>
          <TopSection />
          <LoanApplication />
      </div>
    </Layout>
  );
};

export default Services;
