import { SquarePen } from 'lucide-react'
import { Puzzle } from 'lucide-react'
import { Settings } from 'lucide-react'
import { UserPlus } from 'lucide-react'
import useBackgtoundColor from '../../hooks/useBackgtoundColor'

export default function CompanyCard() {
  const color = useBackgtoundColor((state) => state.color)
  return (
    <section
      className="panel company-card"
      style={{ backgroundColor: color }}
    >
      <div className="company-card-header company-card-actions">
        <div className="company-card-title">
          <h2 className="company-name text" >
            Компания ""
            <SquarePen className="edit-icon" />
          </h2>
        </div>

        <button className="card-btn card-btn-extensions">
          <Puzzle />
          Расширения
        </button>
        <button className="card-btn card-btn-settings">
          <Settings />
          Настройки компании
        </button>
      </div>
      <div className="company-card-footer">
        <button className="card-btn card-btn-add-employee">
          <UserPlus />
          Добавить сотрудника
        </button>
        <button className="card-btn card-btn-link">
          Создать ссылку на компанию
        </button>
      </div>
    </section>
  )
}
