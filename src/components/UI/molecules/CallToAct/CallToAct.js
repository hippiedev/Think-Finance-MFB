import { Link } from "react-router-dom";
import styles from "./CallToAct.module.css";

const CallToAct = () => {
  return (
    <div className={styles.CallToAct}>
      <div className={styles.Wrapper}>
        <span>
          <Link to="/loans/apply">Apply For a Loan</Link>
        </span>
      </div>
    </div>
  );
};

export default CallToAct;
