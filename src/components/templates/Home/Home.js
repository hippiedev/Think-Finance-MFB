import React from 'react';
import Layout from '../../hoc/Layout';
import HeroSection from '../../UI/organisms/HeroSection/HeroSection';
import styles from './Home.module.css';

function Home() {
    return (
        <Layout>
        <div className={styles.Home}>
            <HeroSection/>
        </div>
        </Layout>
    )
}

export default Home
