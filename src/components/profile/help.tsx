import { Paperclip } from 'lucide-react'
export default function Help() {
  return (
    <div className="help-container">
      <h1 className="help-title">Тех. поддержка</h1>
      <p className="help-description">
        Задайте свой вопрос в нашу службу поддержки. Отвечаем быстро.
      </p>
      <input type="text" className="help-input" placeholder="Введите вопрос" />
      <input type="text" className="help-input" placeholder="Тема" />
      <div className="help-actions">
        <a href="" className="help-attach">
          <Paperclip size={20} />
          Прикрепить файл
        </a>
        <button className="help-button">Отправить</button>
      </div>
    </div>
  )
}
