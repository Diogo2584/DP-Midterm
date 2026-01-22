import { Link } from 'react-router-dom';
import styles from '../styles/Navbar.module.css';
import logo from '../assets/logo.png';
function Navbar (){
    return (
        <nav className={styles.navbar}>
         <Link to='/'> <img src={logo} alt="TeaCozy" className={styles.logo}/> </Link>
            <ul className = {styles.ul}>
                <li><Link to='/mission'> Mission </Link>  </li>
                <li> <Link to='/featuredTea'> Featured Tea</Link> </li>
                <li> <Link to='/locations'> Locations </Link> </li>
            </ul>
        </nav>
    );
}

export default Navbar;