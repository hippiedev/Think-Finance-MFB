import styles from "./Input.module.css";

export const Input = (props) => {
  return <input className={styles.Input} {...props} />;
};

export const LoanInput = (props) => {
  return <input className={styles.LoanInput} {...props} />;
};
