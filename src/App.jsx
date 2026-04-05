import './App.css';
import Home from './pages/home.jsx';
import ServicePage from './pages/service.jsx';
import AboutUs from './pages/about-us.jsx';
import ContactUs from './pages/contact-us.jsx';
import {BrowserRouter as Router , Routes, Route} from "react-router";
import Nav from "./components/ui/nav.jsx";
import ProductDetailPage from './pages/product-detail.jsx';
import NotFound from './pages/not-found.jsx';
import TodoPage from './pages/todos.jsx';

function App() {
  



  // props => properties => object,

  return (
    <main>
      <Router>
        <Nav/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicePage />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/products/:id" element={<ProductDetailPage/>} />
          <Route path="/todos" element={<TodoPage/>} />
          <Route path="*" element={<NotFound/>} />
        </Routes>
      </Router>
      
    </main>  
  );
}



export default App;
