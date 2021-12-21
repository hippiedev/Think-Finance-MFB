import styles from './Header.module.css';
import { useState } from 'react';
import NavLinks from '../../molecules/NavLinks/NavLinks';
import burger from '../../../../assets/icons/burger.svg';
import MobileMenu from '../../molecules/MobileMenu/MobileMenu';
import { Link } from 'react-router-dom';

const Header = () => {
    const [menu, showMenu] = useState(false);

    const handleMenu = () => {
        showMenu(!menu)
    }

    return (
      <>
        <div className={styles.Header}>
          <Link to="/">
            <div className={styles.Logo}>TF LOGO</div>
          </Link>
          <NavLinks />
          <img
            id={styles.burgerIcon}
            src={burger}
            alt=""
            onClick={handleMenu}
          />
        </div>
        <MobileMenu handleMenu={handleMenu} menuState={menu} />
      </>
    );
}

export default Header
