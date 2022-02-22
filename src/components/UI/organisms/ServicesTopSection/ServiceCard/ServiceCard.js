import { Link } from 'react-router-dom';
import { Button } from '../../../atoms/Button';
import styles from './ServiceCard.module.css';

const ServiceCard = (props) => {
    let popular;
    props.popular ? popular = 'Popular' : popular = null;
    return (
      <>
        <div
          style={{ background: props.popular ? "#FC6969" : "#D9E2F2" }}
          className={[styles.ServiceCard, styles[popular]].join(' ')}
        >
          {props.popular ? (
            <Button
              noBorderRadius
              buttonStyles={{
                background: "#7D0203",
                padding: "5px 0px",
                textTransform: "uppercase",
                marginBottom: "29px",
                fontSize: "14px",
              }}
            >
              Popular
            </Button>
          ) : null}
          <h2>Consumer Loan</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ultrices
            orci dictumst diam etiam et risus. Urna senectus.
          </p>
          <div style={{ color: props.popular ? "#4D0000" : "#012C7F" }}>
            10%
          </div>
          <Link to="/loans/consumer-loans">
          <Button
            buttonStyles={{
              borderColor: props.popular ? "#620D0D" : "#012C7F",
              color: props.popular ? "#620D0D" : "#012C7F",
              padding: "13px 0px",
            }}
            outlined
          >
            Apply Now
          </Button>
          </Link>
        </div>
        <div
          style={{
            background: props.popular
              ? "linear-gradient(180deg, #FEE6E6 0%, rgba(254, 230, 230, 0) 100%)"
              : "linear-gradient(180deg, #F0F5FF 0%, rgba(240, 245, 255, 0) 100%)",
          }}
          className={styles.Details}
        >
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem tellus
            sagittis tortor lobortis dui erat et cursus etiam. Amet, nulla
            lacinia mollis malesuada malesuada urna sed. Egestas.
          </p>
          <h4>Key Features:</h4>
          <ul style={{color: props.popular ? '#620D0D' : '#012C7F'}}>
            <li>min 6 months</li>
            <li>10% interest for 12 months</li>
            <li>min 6 months</li>
            <li>10% interest for 12 months</li>
            <li>min 6 months</li>
            <li>10% interest for 12 months</li>
            <li>min 6 months</li>
            <li>10% interest for 12 months</li>
          </ul>
        </div>
      </>
    );
}

export default ServiceCard
