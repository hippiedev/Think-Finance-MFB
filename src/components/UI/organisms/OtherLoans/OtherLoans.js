import Card from '../../molecules/Card/Card'
import styles from './OtherLoans.module.css'
import {Grid} from '@mui/material';

const OtherLoans = () => {
    return (
        <div className={styles.OtherLoans}>
            <h3>Other Loans</h3>
            <div className={styles.Wrapper}>
                <Grid container spacing={3}>
                    <Grid item xs={4}>
                        <Card />
                    </Grid>
                    <Grid item xs={4}>
                        <Card />
                    </Grid>
                    <Grid item xs={4}>
                        <Card />
                    </Grid>
                </Grid>
            </div>
        </div>
    )
}

export default OtherLoans
