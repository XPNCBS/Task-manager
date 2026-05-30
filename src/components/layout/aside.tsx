import { NavLink } from 'react-router-dom'
import useBackgtoundColor from '../../hooks/useBackgtoundColor'
import {
  PanelLeftClose,
  UserRoundCog,
  BriefcaseBusiness,
  ChartNoAxesGantt,
  MessageCircleMore,
  MessageCircleQuestionMark,
} from 'lucide-react'

import { useState } from 'react'
export default function Aside() {
  const [isOpen, setIsOpen] = useState(true)
  const toggleAside = () => {
    setIsOpen(!isOpen)
  }

  const asideLinks = [
    { to: '/profile', text: 'Мой профиль', icon: <UserRoundCog /> },
    { to: '/company', text: 'Моя компания', icon: <BriefcaseBusiness /> },
    { to: '/projects', text: 'проекты', icon: <ChartNoAxesGantt /> },
    { to: '/messenger', text: 'месенджер', icon: <MessageCircleMore /> },
    { to: '/help', text: 'Поддержка', icon: <MessageCircleQuestionMark /> },
  ]
  const color = useBackgtoundColor((state) => state.color)
  return (
    <aside className="aside" style={{ backgroundColor: color }}>
      <ul className={`aside__ul ${isOpen ? 'open' : ''}`}>
        <li className=" aside__li--toggle">
          <button className="aside__toggle-button" onClick={toggleAside}>
            <PanelLeftClose />
          </button>
        </li>
        {asideLinks.map((link) => (
          <li key={link.text} className="aside__li">
            <NavLink
              to={link.to}
              className={({ isActive }) =>
                `aside__link ${isActive ? 'active' : ''}`
              }
            >
              {link.icon}
              {isOpen && link.text}
            </NavLink>
          </li>
        ))}
      </ul>
    </aside>
  )
}
