import { Link } from "react-router-dom";
import { Button } from "../../atoms/Button";
import styles from "./OurBlog.module.css";

const OurBlog = () => {
  return (
    <div className={styles.OurBlog}>
      <h5>Why choose thinkfinance</h5>
      <div className={styles.Wrapper}>
        <div className={styles.Media}></div>
        <div className={styles.Content}>
          <h3>Helping SMEs and MSMEs take the next step</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nec tellus
            nibh nec fringilla vitae magnis. Risus ipsum sed vestibulum ut
            fermentum magna risus aliquet urna. Nisi, neque ultrices vulputate
            ullamcorper pharetra. Pharetra nulla vulputate netus odio lobortis
            porttitor scelerisque. Dolor suspendisse massa amet{" "}
          </p>
          <Link to="/about-us">
            <div className={styles.ButtonWrap}>
              <Button>Read More</Button>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OurBlog;
