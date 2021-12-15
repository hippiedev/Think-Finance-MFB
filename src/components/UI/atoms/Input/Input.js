import styles from './Input.module.css';

const Input = ({ type, placeholder, name, id, value }) => {
  return (
    <input className={styles.Input} type={type || 'text'} placeholder={placeholder || ''} name={name} id={id} value={value} />
  );
};

export default Input;
