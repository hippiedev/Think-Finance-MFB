import styles from './FormProgress.module.css';

function FormProgress() {
    let activeToggle = 'active'
  return (
    <div className={styles.FormProgress}>
      <div className={[styles.ProgressBar, styles[activeToggle]].join(" ")}></div>
      <div className={styles.ProgressBar}></div>
      <div className={styles.ProgressBar}></div>
      <div className={styles.ProgressBar}></div>
      <div className={styles.ProgressBar}></div>
    </div>
  );
}

export default FormProgress