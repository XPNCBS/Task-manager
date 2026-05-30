import { Plus, Grid2x2, Pencil, Trash } from 'lucide-react'
import useBackgtoundColor from '../../hooks/useBackgtoundColor'

export default function Companies() {
  const names = [
    'Google',
    'Apple',
    'Microsoft',
    'Amazon',
    'Google',
    'Apple',
    'Microsoft',
    'Amazon',
  ]
  const color = useBackgtoundColor((state) => state.color)
  return (
    <div className="companies" style={{ backgroundColor: color }}>
      <h2 className="companies__title">Компании</h2>
      <ul className="companies__list">
        {names.map((name) => (
          <li key={name} className="companies__item">
            <Grid2x2 className="companies__icon" size={20} />
            <span className="companies__name">{name}</span>
            <div className="companies__actions">
              <button
                className="companies__btn companies__btn--edit"
                title="Редактировать"
              >
                <Pencil size={16} />
              </button>
              <button
                className="companies__btn companies__btn--delete"
                title="Удалить"
              >
                <Trash size={16} />
              </button>
            </div>
          </li>
        ))}
      </ul>
      <button className="companies__item companies__item--add">
        <Plus size={20} className="companies__icon" />
        <span className="" >Добавить компанию</span>
      </button>
    </div>
  )
}
