import styles from './FormProgress.module.css';

function FormProgress(props) {
  return (
    <div className={styles.FormProgress}>
      <div style={{background: props.formStep === "client-info" ? '#000': null}} className={styles.ProgressBar}></div>
      <div style={{background: props.formStep === "personal-info" ? '#000': null}} className={styles.ProgressBar}></div>
      <div style={{background: props.formStep === "business-info" ? '#000': null}} className={styles.ProgressBar}></div>
      <div style={{background: props.formStep === "kin-info" ? '#000': null}} className={styles.ProgressBar}></div>
      <div style={{background: props.formStep === "other-info" ? '#000': null}} className={styles.ProgressBar}></div>
    </div>
  );
}

export default FormProgress