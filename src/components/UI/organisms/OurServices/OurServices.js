import { TextButton } from "../../atoms/Button";
import Card from "../../molecules/Card/Card";
import styles from "./OurServices.module.css";

const OurServices = () => {
  return (
    <div className={styles.OurServices}>
      <h5>Our Services</h5>
      <div className={styles.Wrapper}>
        <div className={styles.TextCard}>
          <h3>Need a Loan</h3>
          <p>
            Do you need money to boost your business, buy a new car, pay school
            fees? We can offer you loans up to ₦5,000,000, conveniently spread
            over 3-12 months with a flexible enough payment plan.
          </p>
          <TextButton>View all loan options</TextButton>
        </div>
        <Card color="green" />
        <Card color="" />
        <Card color="" />
      </div>
    </div>
  );
};

export default OurServices;
