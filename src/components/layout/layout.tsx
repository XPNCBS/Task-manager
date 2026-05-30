import { Outlet } from 'react-router-dom'
import Aside from './aside'
export default function Layout() {
  return (
    <div className="layout">
      <Aside />
      <section className="dashboard">
        <Outlet />
      </section>
    </div>
  )
}
