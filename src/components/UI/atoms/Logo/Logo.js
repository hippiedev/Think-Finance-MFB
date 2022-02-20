import styles from './Logo.module.css';
import {Link} from 'react-router-dom';

const Logo = () => {
  return (
    <Link to="/">
            <div className={styles.Logo}>TF LOGO</div>
          </Link>
  )
}

export default Logo