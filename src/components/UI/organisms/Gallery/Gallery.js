import styles from './Gallery.module.css';
import img1 from '../../../../assets/images/img1.png';
import img2 from '../../../../assets/images/img2.png';
import img3 from '../../../../assets/images/img3.png';
import img4 from '../../../../assets/images/img4.png';
import img5 from '../../../../assets/images/img5.png';
import img6 from '../../../../assets/images/img6.png';
import Grid from '@mui/material/Grid';



function Gallery() {
  return (
    <div className={styles.Gallery}>
        <Grid container spacing={2}>
            <Grid item xs={6} sm={7}>
                <img src={img1} alt="" className={styles.Image} />
            </Grid>
            <Grid item xs={6} sm={5}>
                <img src={img2} alt="" className={styles.Image} />
            </Grid>
            <Grid item xs={6} sm={5}>
                <img src={img3} alt="" className={styles.Image} />
            </Grid>
            <Grid item xs={6} sm={7}>
                <img src={img4} alt="" className={styles.Image} />
            </Grid>
            <Grid item xs={6} sm={6}>
                <img src={img5} alt="" className={styles.Image} />
            </Grid>
            <Grid item xs={6} sm={6}>
                <img src={img6} alt="" className={styles.Image} />
            </Grid>
        </Grid>
    </div>
  );
}

export default Gallery;
