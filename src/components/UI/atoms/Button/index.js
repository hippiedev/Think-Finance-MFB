import styles from "./Button.module.css";

export const Button = (props) => {
  return (
    <button
      style={{
        borderRadius: props.noBorderRadius ? "0px" : null,
        border: props.outlined ? "1px solid #000" : null,
        background: props.outlined ? "transparent" : "#000",
        color: props.outlined ? "#000" : "#fff",
        ...props.buttonStyles,
      }}
      className={styles.Button}
    >
      {props.children}
    </button>
  );
};

export const TextButton = (props) => {
  return (
    <button {...props} className={styles.TextButton}>
      {props.children}
    </button>
  );
};
