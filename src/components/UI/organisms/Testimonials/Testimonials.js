import { Grid } from "@mui/material";
import styles from "./Testimonials.module.css";

const Testimonials = () => {
  return (
    <div className={styles.Testimonials}>
      <h5>Testimonials</h5>
      <h2>
        Here’s what people are <span>saying</span>
      </h2>
      <div className={styles.TestimonialWrap}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} lg={4}>
            <div className={styles.TestimonialCard}>
                <h3>Customer Name</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Metus gravida ultrices ut habitasse imperdiet congue. Proin tempor, tellus placerat ornare eu. Non velit, mattis ut dictumst id eleifend in massa. Elit maecenas ultrices dui ullamcorper sit et. Ipsum pellentesque pharetra lorem magna porta in porta eu. Ut amet cursus eu feugiat sit vel.</p>
            </div>
          </Grid>
          <Grid item xs={12} sm={6} lg={4}>
            <div className={styles.TestimonialCard}>
                <h3>Customer Name</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Metus gravida ultrices ut habitasse imperdiet congue. Proin tempor, tellus placerat ornare eu. Non velit, mattis ut dictumst id eleifend in massa. Elit maecenas ultrices dui ullamcorper sit et. Ipsum pellentesque pharetra lorem magna porta in porta eu. Ut amet cursus eu feugiat sit vel.</p>
            </div>
          </Grid>
          <Grid item xs={12} sm={6} lg={4}>
            <div className={styles.TestimonialCard}>
                <h3>Customer Name</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Metus gravida ultrices ut habitasse imperdiet congue. Proin tempor, tellus placerat ornare eu. Non velit, mattis ut dictumst id eleifend in massa. Elit maecenas ultrices dui ullamcorper sit et. Ipsum pellentesque pharetra lorem magna porta in porta eu. Ut amet cursus eu feugiat sit vel.</p>
            </div>
          </Grid>
        </Grid>
      </div>
    </div>
  );
};

export default Testimonials;
