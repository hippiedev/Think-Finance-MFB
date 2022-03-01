import Card from '../../molecules/Card/Card'
import styles from './OtherLoans.module.css'
import {Grid} from '@mui/material';

const OtherLoans = () => {
    return (
        <div className={styles.OtherLoans}>
            <h3 className={styles.Title}>Other Loans</h3>
            <div className={styles.Wrapper}>
                <Grid container spacing={3}>
                    <Grid item xs={4}>
                        <Card loanType="consumer"/>
                    </Grid>
                    <Grid item xs={4}>
                        <Card color="green" loanType="business"/>
                    </Grid>
                    <Grid item xs={4}>
                        <Card loanType="education" />
                    </Grid>
                </Grid>
            </div>
        </div>
    )
}

export default OtherLoans
