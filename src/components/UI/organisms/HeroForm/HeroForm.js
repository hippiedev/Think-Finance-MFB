import { Button } from '../../atoms/Button'
import FormInput from '../../molecules/FormInput/FormInput'
import styles from './HeroForm.module.css'

const HeroForm = () => {
    return (
        <div className={styles.HeroForm}>
            <div className={styles.FormHeader}>
                <h1>How much do you want</h1>
                <p>Enter your preferred loan specifications below</p>
            </div>
            <div id={styles.Wrap}>
            <FormInput label="amount (naira)" placeholder="Enter Amount here" type="number" />
            </div>
            <div id={styles.Wrap}>
            <FormInput label="loan type" placeholder="Select Loan Type" type="text" />
            </div>
            <div id={styles.Wrap}>
            <FormInput label="duration" type="text" />
            </div>
            <div  id={styles.Wrap}>
            <Button>Calculate</Button>
            </div>
            <div className={styles.ViewRates}>View all rates</div>

        </div>
    )
}

export default HeroForm