import {Routes, Route} from 'react-router-dom'
import './App.css'
import LandingPage from './page/landingpage'
import Authentication from './page/authentication.jsx'
// import Landing from './page/landing'
import {AuthProvider} from './context/AuthContext.jsx'

function App() {


  return (
    <>
    <AuthProvider>
      <Routes>
        <Route path={"/"} element={<LandingPage />} />
        <Route path={"/signup"} element={<Authentication />} />
      </Routes>
    </AuthProvider >  
    </>
  )
}

export default App
