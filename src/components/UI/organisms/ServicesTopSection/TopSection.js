import { Grid } from '@mui/material';
import ServiceCard from './ServiceCard/ServiceCard';
import styles from './TopSection.module.css';

function TopSection() {
    return (
        <div className={styles.TopSection}>
            <div className={styles.top}>
            </div>
            <h1>Get simple structured loans with flexible payments</h1>
            <div className={styles.Wrapper}>
            <Grid style={{display: 'flex', alignItems: 'flex-end'}} container spacing={3}>
                <Grid item xs={12} sm={6} md={3}>
                <ServiceCard />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                <ServiceCard />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                <ServiceCard popular />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                <ServiceCard />
                </Grid>
            </Grid>
            </div>
        </div>
    )
}

export default TopSection
