import Layout from '../../hoc/Layout';
import TopSection from '../../UI/organisms/AboutTopSection/TopSection';
import styles from './About.module.css';

const About = () => {
    return (
        <Layout>
        <div className={styles.About} >
            <TopSection />
        </div>
        </Layout>
    )
}

export default About
