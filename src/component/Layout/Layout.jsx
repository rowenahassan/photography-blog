import Navbar from '../Navbar/Navbar'
import { Outlet } from 'react-router'
import Footer from '../Footer/Footer'

export default function Layout() {
  return (
    <div className="min-vh-100 d-flex flex-column bg-slate-50">
      <Navbar/>

      <main>
        <Outlet/>
      </main>

      <Footer/>
    </div>
  )
}
