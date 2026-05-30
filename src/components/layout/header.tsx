import { Search } from 'lucide-react'
import useBackgtoundColor from '../../hooks/useBackgtoundColor'
interface headerProps {
  title: string
  placeholder?: string
}
export default function Header({ title, placeholder }: headerProps) {
  const color = useBackgtoundColor((state) => state.color)
  return (
    <header className="header" style={{ backgroundColor: color }}>
      <h2 className="header__title">{title}</h2>
      {placeholder && (
        <div className="header__input">
          {' '}
          <Search />
          <input type="text" placeholder={placeholder} />
        </div>
      )}
    </header>
  )
}
