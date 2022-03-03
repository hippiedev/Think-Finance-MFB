import { Button } from "../../atoms/Button";
import styles from "./MobileBanking.module.css";

const MobileBanking = () => {
  return (
    <div className={styles.MobileBanking}>
      <h5>mobile banking</h5>

      <div className={styles.Wrapper}>
        <h2>Go mobile, <span>bank with us anywhere, anytime!</span></h2>
        <p>
          Access our services anywhere at anytime on your mobile phone with our mobile app <span>GoCash</span>
        </p>
        <div style={{display: 'none'}} className={styles.ButtonWrap}>
          <span>
            <Button>Primary Button</Button>
          </span>
          <span>
            <Button>Primary Button</Button>
          </span>
        </div>
        <div className={styles.ComingSoon}>
          Coming Soon...
        </div>
      </div>
    </div>
  );
};

export default MobileBanking;
