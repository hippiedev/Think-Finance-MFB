import styles from './Card.module.css';
import line from '../../../../assets/icons/Line.png';
import { TextButton } from '../../atoms/Button';

const Card = (props) => {
    return (
        <div style={{boxShadow: props.color === 'green' ? '0px 20px 40px rgba(22, 22, 22, 0.1), inset 0px 12px 0px #42BE65': '0px 20px 40px rgba(22, 22, 22, 0.1), inset 0px 12px 0px #0F62FE'}} className={styles.Card} {...props}>
            <div id={styles.top}></div>
            <div className={styles.CardContent}>
                <h3>Business Loan</h3>
                <img src={line} alt="" />
                <p>Sometimes, we all need a little extra cash to help us go through hard times. Our business loans affords you the opportunity to take the next big step</p>
                <TextButton >Text Button</TextButton>
            </div>
        </div>
    )
}

export default Card
