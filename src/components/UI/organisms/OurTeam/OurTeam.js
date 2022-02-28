import { Grid } from '@mui/material';
import styles from './OurTeam.module.css';
import TeamCard from './TeamCard/TeamCard';

const OurTeam = () => {
    return (
        <div className={styles.OurTeam}>
            <h3>Our Board of Directors</h3>
            <div className={styles.Wrapper}>
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={6} lg={4}>
                        <TeamCard/>
                    </Grid>
                    <Grid item xs={12} sm={6} lg={4}>
                        <TeamCard/>
                    </Grid>
                    <Grid item xs={12} sm={6} lg={4}>
                        <TeamCard/>
                    </Grid>
                    <Grid item xs={12} sm={6} lg={4}>
                        <TeamCard/>
                    </Grid>
                    <Grid item xs={12} sm={6} lg={4}>
                        <TeamCard/>
                    </Grid>
                    <Grid item xs={12} sm={6} lg={4}>
                        <TeamCard/>
                    </Grid>
                </Grid>
            </div>
        </div>
    )
}

export default OurTeam
