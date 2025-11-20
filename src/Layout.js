import Header from './Header';
import Nav from './Nav';
import Footer from './Footer';
import { useStoreState, useStoreActions } from 'easy-peasy'; // Easy Peasy Redux chapter 22
import { Outlet } from 'react-router-dom';

//Custom Hooks chapter 20 width!!
const Layout = () => {
    
    const search = useStoreState((state) => state.search); 
    const setSearch = useStoreActions ((action) => action.setSearch);

    return(
        <div className="App">
            <Header title="React JS Blog" /> 
            <Nav search={search} setSearch={setSearch} />
            <Outlet/>
            <Footer/>
        </div>
    )
}

export default Layout