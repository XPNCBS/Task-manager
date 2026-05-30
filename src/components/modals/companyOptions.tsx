export default function CompanyOptions() {
  return (
    <div className="company-options-modal-overlay">
      <h2 className="company-options-modal-title">Настройки компании</h2>
      <div className="company-options-modal-content">
        <ul>
          <li>
            <p>Кто может создавать новые проекты</p>
            <select name="" id="">
              <option value="">Руководители проектов и администраторы</option>
              <option value="">Все пользователи</option>
            </select>
          </li>
          <li>
            <p>Кто может видеть страницу “Отчёты”</p>
            <select name="" id="">
              <option value="">Руководители проектов и администраторы</option>
              <option value="">Все пользователи</option>
            </select>
          </li>
          <li>
            <p>Кто может редактировать должность пользователя</p>
            <select name="" id="">
              <option value="">Руководители проектов и администраторы</option>
              <option value="">Все пользователи</option>
            </select>
          </li>
          <li>
            <p>Кто может создавать групповые чаты</p>
            <select name="" id="">
              <option value="">Руководители проектов и администраторы</option>
              <option value="">Все пользователи</option>
            </select>
          </li>
          <li>
            <p>Кто может видеть e-mail-ы в карточках сотрудников</p>
            <select name="" id="">
              <option value="">Руководители проектов и администраторы</option>
              <option value="">Все пользователи</option>
            </select>
          </li>
          <li>
            <p>Кто может редактировать свой e-mail</p>
            <select name="" id="">
              <option value="">Руководители проектов и администраторы</option>
              <option value="">Все пользователи</option>
            </select>
          </li>
          <li>
            <p>Кто может видеть страницу “Лицензия и оплаты”</p>
            <select name="" id="">
              <option value="">Руководители проектов и администраторы</option>
              <option value="">Все пользователи</option>
            </select>
          </li>
        </ul>
      </div>
    </div>
  )
}
