import Layout from '../../hoc/Layout';
import TopSection from '../../UI/organisms/AboutTopSection/TopSection';
import Gallery from '../../UI/organisms/Gallery/Gallery';
import OurStory from '../../UI/organisms/OurStory/OurStory';
import styles from './About.module.css';

const About = () => {
    return (
        <Layout>
        <div className={styles.About} >
            <TopSection />
            <OurStory />
            <Gallery />
        </div>
        </Layout>
    )
}

export default About
