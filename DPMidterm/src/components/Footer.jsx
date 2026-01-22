import styles from '../styles/Footer.module.css';
function Footer (){
    return (
        <footer>
            <div className={styles.cozy}>
        <h3> The Tea Cozy</h3>
        <h5> contact@theteacozy.com</h5>
        <h5> 917-555-8904</h5>
        </div>
        <h5 className={styles.copyright}> copyright The Tea Cozy 2017</h5>
        </footer>
    );
}
export default Footer;