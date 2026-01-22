import styles from '../styles/Locations.module.css';
import Footer from '../components/Footer.jsx';
function Locations(){
    return(
        <div>
        <div className={styles.container}>
        <h2 className={styles.title}> Locations </h2>
        <div className={styles.locationAlign}>
            <div className={styles.locationCard}>
                <h3> DownTown</h3>
                <p> 384 West 4th St</p>
                   <p> Suite 108 </p>
                   <p> Portland, Maine</p>
            </div>
            <div className={styles.locationCard}>
            <h3> East Bayside </h3>
                   <p> 3433 Phisherman's Avenue</p>
                   <p> (Northwest Corner) </p>
                   <p> Portland, Maine </p>
            </div>
            <div className={styles.locationCard}>
            <h3> Oakdale</h3>
                   <p> 515 Crescent Avenue </p>
                   <p> Second Floor</p>
                   <p> Portland, Maine</p>
            </div>
            </div>
            
        </div>
        <Footer />
        </div>
    )
}

export default Locations;