import { LoanInput } from '../../atoms/Input/Input';
import Logo from '../../atoms/Logo/Logo'
import FormProgress from './FormProgress/FormProgress'
import styles from './FormSection.module.css';


function FormSection() {
  return (
    <div className={styles.FormSection}>
        <Logo />
        <FormProgress />
        <div className={styles.FormDetails}>
            <h2>Personal Information</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pretium nulla facilisi varius lobortis amet tincidunt massa amet molestie.</p>
        </div>
        <div className={styles.FormGroup}>
          <LoanInput placeholder="Placeholder" />
          <LoanInput placeholder="Placeholder" />
          <LoanInput placeholder="Placeholder" />
          <LoanInput placeholder="Placeholder" />
        </div>
    </div>
  )
}

export default FormSection