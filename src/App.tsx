import { BrowserRouter,Routes,Route } from "react-router"
import Home from "./pages/home"
import Features from "./pages/features"
import About from './pages/about'
import Benefits from "./pages/benefits"
import RootLayout from "./RootLayout"
function App() {
  

  return (
    <BrowserRouter>
      <Routes >
        <Route  element={<RootLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />  
        <Route path="/features" element={<Features />} />
        <Route path="/benefit" element={<Benefits />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
