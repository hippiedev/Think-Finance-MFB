import { Link } from 'react-router-dom';
import { Button } from '../../atoms/Button'
import styles from './LoanDescription.module.css'

const LoanDescription = (props) => {
    return (
      <div className={styles.LoanDescription}>
        <div className={styles.Wrapper}>
        <div className={styles.MainContent}>
          {props.description}
          <div className={styles.ButtonWrap}>
            <Link to="/loans/apply">
            <Button buttonStyles={{ padding: "16px 30.5px", fontSize: "16px" }}>
              Apply For Loan
            </Button>
            </Link>
          </div>
        </div>
        <div className={styles.Features}>
          <div>
            <h3>Features</h3>
            <ul>
              {props.features}
            </ul>
          </div>
          <div>
            <h3>Requirements</h3>
            <ul>
              {props.requirements}
            </ul>
          </div>
        </div>
        </div>
      </div>
    );
}

export default LoanDescription
