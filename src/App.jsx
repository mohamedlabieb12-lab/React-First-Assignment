
import Navbar from './component/Navbar/Navbar'
import Footer from './component/Footer/Footer';
import Home from './component/Home/Home'
import About from './component/About/About'
import Contact from './component/Contact/Contact'
import Portfolio from './component/PortFolio/Portfolio'
import { createBrowserRouter } from 'react-router-dom'
import Layout from './component/Layout/Layout'
import NotFund from './component/Not Found/NotFund'
import { RouterProvider } from 'react-router';

let x = createBrowserRouter([{ path:"" , element:<Layout/> , children:[
  { path: "Home" , element:<Home/>},
  { path: "About" , element:<About/> },
  { path: "Portfolio" , element:<Portfolio/>},
  { path: "Contact" , element:<Contact/>},
  { path: "*" , element:<NotFund/>}
  
]}])
function App() {

  return ( 
  <>
  
  <RouterProvider router={x} ></RouterProvider>
    </>
  )
}

export default App
