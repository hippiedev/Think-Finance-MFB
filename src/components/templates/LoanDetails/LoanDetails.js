import Layout from '../../hoc/Layout'
import LoanDescription from '../../UI/organisms/LoanDescription/LoanDescription'
import TopSection from '../../UI/organisms/LoanDetailsTopSection/TopSection'
import OtherLoans from '../../UI/organisms/OtherLoans/OtherLoans'
import styles from './LoanDetails.module.css'

const LoanDetails = () => {
    return (
        <Layout>
        <div className={styles.LoanDetails}>
            <TopSection />
            <LoanDescription />
            <OtherLoans />
        </div>
        </Layout>
    )
}

export default LoanDetails
