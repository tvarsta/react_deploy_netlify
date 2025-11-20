//Custom Hooks chapter 20 width, import "fa:s"
import { FaLaptop, FaTabletAlt, FaMobileAlt } from 'react-icons/fa';
// Tehokkuuden parantamiseksi on parempi käyttää useWindowSize hookia 
// suoraan Header tiedostossa ja olla käyttämättä Contexia
import useWindowSize from './hooks/useWindowSize'; //Custom Hooks chapter 20

const Header = ({ title }) => {
    const { width } = useWindowSize(); //Custom Hooks chapter 20
    //const { width } = useContext( DataContext );
    return(
        <header className="Header">
            <h1>{title}</h1>
            {/* Custom Hooks chapter 20 width, import "fa:s" */}
            {width < 768 ? <FaMobileAlt />
                : width < 992 ? <FaTabletAlt />
                    : <FaLaptop />}
        </header>
    )
}

export default Header