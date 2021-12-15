import styles from "./Button.module.css";

export const Button = ({children, noBorderRadius, outlined}) => {
  return <button style={{borderRadius: noBorderRadius ? '0px' : null, border: outlined ? '2px solid #000' : null, background: outlined ? 'transparent' : '#000', color: outlined ? '#000' : '#fff'  }} className={styles.Button}>{children}</button>;
};

export const TextButton = ({children}) => {
  return <button className={styles.TextButton}>{children}</button>
}
