import Layout from '../../hoc/Layout';
import TopSection from '../../UI/organisms/AboutTopSection/TopSection';
import OurStory from '../../UI/organisms/OurStory/OurStory';
import styles from './About.module.css';

const About = () => {
    return (
        <Layout>
        <div className={styles.About} >
            <TopSection />
            <OurStory />
        </div>
        </Layout>
    )
}

export default About
