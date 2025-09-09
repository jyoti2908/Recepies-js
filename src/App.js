import logo from './logo.svg';
import './App.css';
import Nav from './component/Nav';
import { ProductProvider } from './context/ProductContext';
import ProductList from './component/ProductList';
import Footer from './component/Footer';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import About from './pages/about'
import Contact from './pages/contact';
import Blog from './pages/blog';
import Recepies from './pages/recepies';
import Login from './pages/login';
function App() {
  return (
    <div className="App">
      <ProductProvider>
        <BrowserRouter>
          <Nav />
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/about" element={<About />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/blog' element={<Blog />} />
            <Route path='/recepies' element={<Recepies />} />
            <Route path = 'login' element ={<Login/>}/>
          </Routes>
          <Footer />
        </BrowserRouter>
      </ProductProvider>
    </div>
  );
}
export default App;
