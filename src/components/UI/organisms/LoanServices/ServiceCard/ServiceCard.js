import styles from './ServiceCard.module.css';
import line from '../../../../../assets/icons/Line.png';
import { Button } from '../../../atoms/Button';

function ServiceCard(props) {
    return (
      <div className={styles.ServiceCard}>
        {props.popular ? <span className={styles.Popular}>Popular</span> : null}
        <h1>Daily Savings</h1>
        <img src={line} alt="" />
        <p>Sometimes, we all need a little extra cash to help us go through hard times. Our business loans affords you the opportunity to take the next big step</p>
        <div className={styles.ButtonWrap}>
        <Button buttonStyles={{padding: '16px 24px'}}>Primary Button</Button>
        </div>
      </div>
    );
}

export default ServiceCard
