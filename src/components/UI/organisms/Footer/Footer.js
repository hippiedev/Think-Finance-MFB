import styles from "./Footer.module.css";

function Footer() {
  return (
    <div className={styles.Footer}>
      <div className={styles.Wrapper}>
        <ul className={styles.MainList}>
          <li>TF LOGO</li>
          <li>
            51 Road, House 35, Beside Slot shop. Festac Town, Lagos Nigeria.
          </li>
          <li>
            (+234) 818 5453 116
            <br />
            (+234) 812 5189 602
          </li>
          <li> info@thinkfinancemfb.com</li>
        </ul>
        <ul>
            <li>Company</li>
            <li>About Us</li>
            <li>Careers</li>
            <li>Board</li>
        </ul>
        <ul>
            <li>Services</li>
            <li>Loans</li>
            <li>Accounts</li>
            <li>Esusu</li>
            <li>GOcash</li>
            <li>FinCorp</li>
        </ul>
        <ul>
            <li>Questions</li>
            <li>FAQ</li>
            <li>Contact Us</li>
        </ul>
      </div>
      <div className={styles.FooterBottom}>
        <ul>
          <li>Terms of Use</li>
          <li>Privacy Policy</li>
          <li>Sitemap</li>
        </ul>
      </div>
    </div>
  );
}

export default Footer;
