import berry from '../assets/berryblitz.jpg';
import rum from '../assets/spiced-rum.jpg';
import donut from '../assets/img-donut.jpg';
import myrtle from '../assets/myrtle-ave.jpg';
import bizarre from '../assets/bedford-bizarre.jpg';
import styles from '../styles/FeaturedTea.module.css';
import Footer from '../components/Footer.jsx';
function FeaturedTea() {
  return (
    <div className={styles.container}>
      <h2>Tea of the Month</h2>
      <h4>What's Steeping at The Tea Cozy?</h4>
      <div className={styles.imgContainer1}> 
        <div className={styles.teaCard}>
        <img src ={berry} alt="Berry Blitz" className={styles.tea}/>
        <h4> Fall Berry Blitz Tea  </h4>
        </div>
        <div className={styles.teaCard}>
        <img src ={rum} alt="Spiced Rum" className={styles.tea}/>
        <h4> Spiced Rum Tea </h4>
        </div>
        <div className={styles.teaCard}>
        <img src ={donut} alt="Maple Donut" className={styles.tea}/>
        <h4> Seasonal Donuts  </h4>
        </div>
        </div>
        <div className={styles.imgContainer2}>
        <div className={styles.teaCard}>
        <img src ={myrtle} alt="Myrtle Ave" className={styles.tea}/>
        <h4> Myrtle Ave Tea </h4>
        </div>
        <div className={styles.teaCard}>
        <img src ={bizarre} alt="Bedford Bizzare" className={styles.tea}/>
        <h4> Bedford Bizarre Tea </h4>
        </div>
        </div>
       <Footer />
    </div>
  );
}   

export default FeaturedTea;