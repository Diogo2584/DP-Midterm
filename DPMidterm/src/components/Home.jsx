import styles from '../styles/Home.module.css';
import Footer from './Footer.jsx';
function Home() {
    return (
        <>
        <div className={styles.container}>
            <div className={styles.mission}> 
            <h2> Our Mission </h2>
            <h4> Handpicked, Artisanally Curated, Free Range, Sustainable, Small Batch, Fair Trade, Organic Tea </h4>
        </div>
        </div>
        <Footer /> 
        </>
    );
}

export default Home;