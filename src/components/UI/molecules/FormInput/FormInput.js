import Input from '../../atoms/Input/Input';
import styles from './FormInput.module.css';

const FormInput = (props) => {
    return (
        <>
        <label className={styles.Label}>{props.label}</label>
        <Input {...props} />
        </>
    )
}

export default FormInput