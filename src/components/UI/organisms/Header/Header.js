import styles from './Header.module.css';
import NavLinks from '../../molecules/NavLinks/NavLinks';
import burger from '../../../../assets/icons/burger.svg';

const Header = () => {
    return (
        <div className={styles.Header}>
            <div className={styles.Logo}>TF LOGO</div>
            <NavLinks/>
            <img id={styles.burgerIcon} src={burger} alt="" />
        </div>
    )
}

export default Header
