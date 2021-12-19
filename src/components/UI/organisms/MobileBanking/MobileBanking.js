import { Button } from "../../atoms/Button";
import styles from "./MobileBanking.module.css";

const MobileBanking = () => {
  return (
    <div className={styles.MobileBanking}>
      <h5>mobile banking</h5>

      <div className={styles.Wrapper}>
        <h2>Go mobile, <span>bank with us anywhere, anytime!</span></h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed dictumst
          proin hendrerit quis vulputate risus pellentesque id. Ac diam eu augue
          id auctor in praesent id varius. Tincidunt blandit lacus nibh vel.
        </p>
        <div className={styles.ButtonWrap}>
          <span>
            <Button>Primary Button</Button>
          </span>
          <span>
            <Button>Primary Button</Button>
          </span>
        </div>
      </div>
    </div>
  );
};

export default MobileBanking;
