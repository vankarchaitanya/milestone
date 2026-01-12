import Header from './Components/header'
import Footer from './Components/footer'
import { Outlet } from 'react-router'
const RootLayout = () => {
  return (
<>
<Header />
<main>
<Outlet />
</main>
<Footer />
</>
  )
}

export default RootLayout