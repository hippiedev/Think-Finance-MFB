import React from 'react';
import Layout from '../../hoc/Layout';
import CallToAct from '../../UI/molecules/CallToAct/CallToAct';
import HeroSection from '../../UI/organisms/HeroSection/HeroSection';
import OurMission from '../../UI/organisms/OurMission/OurMission';
import styles from './Home.module.css';

function Home() {
    return (
        <Layout>
        <div className={styles.Home}>
            <HeroSection/>
            <CallToAct />
            <OurMission />
        </div>
        </Layout>
    )
}

export default Home
