//CSS
import './assets/css/styles.css'

import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import { Routes,Route } from 'react-router-dom'
import Container from './components/Container'
import Iphone from './Pages/Iphone'
import NotFound from './Pages/NotFound'

function App() {

  return (
    <>

      <Header />
        <Routes> 
                <Route path='/' element={<Container />} />
                <Route path='/iphone' element={<Iphone/> }/>
                <Route path='*' element={<NotFound /> }/>
        </Routes>
      <Footer />
    </>
  )
}

export default App
