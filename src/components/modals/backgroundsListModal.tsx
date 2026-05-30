import BackgroundGallery from './backroundGallery'
import { useState } from 'react'
import { selectBackground } from '../../utils/selectBackground'
export default function BackgroundsListModal() {
  const [searchQuery, setSearchQuery] = useState('')
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value)
  }
  return (
    <div className="backgrounds-list-modal-overlay" >
      <h2 className="backgrounds-list-modal-title">Выберите фон</h2>
      <div className="backgrounds-list-modal-search-container">
        <label
          htmlFor="backgrounds-list-modal-search"
          className="backgrounds-list-modal-search-label"
        >
          <input
            type="text"
            placeholder="Поиск среди 200 картинок на Unslaph"
            value={searchQuery}
            onChange={handleSearchChange}
            className="backgrounds-list-modal-search-input"
          />
        </label>
      </div>
      <BackgroundGallery searchQuery={searchQuery} />
    </div>
  )
}
