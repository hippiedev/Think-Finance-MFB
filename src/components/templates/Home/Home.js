import React from 'react';
import Layout from '../../hoc/Layout';
import CallToAct from '../../UI/molecules/CallToAct/CallToAct';
import HeroSection from '../../UI/organisms/HeroSection/HeroSection';
import OurMission from '../../UI/organisms/OurMission/OurMission';
import OurServices from '../../UI/organisms/OurServices/OurServices';
import styles from './Home.module.css';

function Home() {
    return (
        <Layout>
        <div className={styles.Home}>
            <HeroSection/>
            <CallToAct />
            <OurMission />
            <OurServices />
        </div>
        </Layout>
    )
}

export default Home
