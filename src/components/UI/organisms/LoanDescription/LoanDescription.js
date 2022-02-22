import { Link } from 'react-router-dom';
import { Button } from '../../atoms/Button'
import styles from './LoanDescription.module.css'

const LoanDescription = () => {
    return (
      <div className={styles.LoanDescription}>
        <div className={styles.Wrapper}>
        <div className={styles.MainContent}>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ultrices
            ac, elementum venenatis neque, platea nunc, at. Dictum eros,
            praesent amet, non, enim, justo, integer ridiculus. Magna ac mauris
            vulputate dignissim sed non arcu volutpat. Augue hendrerit quis in
            consequat nisl elementum, mi congue. Leo, vulputate vitae a laoreet.
            Turpis habitant dolor sed amet amet.
            <br />
            <br />
            Parturient non nisi eget etiam arcu, auctor lectus. Cursus nullam
            consequat convallis gravida. Auctor augue ultrices id viverra quis
            enim, lectus congue netus. Nec risus non sollicitudin montes, sem
            sagittis, a ullamcorper. Sem ipsum, dictum eget ut senectus in
            sodales pharetra sed. Consectetur phasellus adipiscing id tellus.
            Felis maecenas ut ipsum blandit risus ipsum nibh tristique. Pretium,
            eros, sed in ut dapibus. Ac ultricies faucibus volutpat, ipsum
            potenti scelerisque nec laoreet. Elementum erat leo, duis vulputate.
            Suspendisse fringilla venenatis, est elit eget cursus amet. Turpis
            suspendisse penatibus molestie felis amet. Dictum duis morbi
            sagittis sodales quam ipsum proin eget. Sit eu condimentum dui
            praesent blandit convallis facilisis vel. Amet a feugiat faucibus
            aliquet pretium, nibh ut sagittis fermentum.
          </p>
          <div className={styles.ButtonWrap}>
            <Link to="/loans/apply">
            <Button buttonStyles={{ padding: "16px 30.5px", fontSize: "16px" }}>
              Apply For Loan
            </Button>
            </Link>
          </div>
        </div>
        <div className={styles.Features}>
          <div>
            <h3>Features</h3>
            <ul>
              <li>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus
                id vel arcu urna{" "}
              </li>
              <li>
                consectetur faucibus sed sed varius. Nisi turpis nunc, quis
              </li>
              <li>
                maecenas dui mauris leo. Suspendisse nec auctor{" "}
              </li>
              <li>
                semper eu non. Sed eget auctor volutpat egestas odio tristique.
              </li>
            </ul>
          </div>
          <div>
            <h3>Documents needed</h3>
            <ul>
              <li>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus
                id vel arcu urna{" "}
              </li>
              <li>
                consectetur faucibus sed sed varius. Nisi turpis nunc, quis
              </li>
              <li>
                maecenas dui mauris leo. Suspendisse nec auctor{" "}
              </li>
              <li>
                semper eu non. Sed eget auctor volutpat egestas odio tristique.
              </li>
            </ul>
          </div>
        </div>
        </div>
      </div>
    );
}

export default LoanDescription
