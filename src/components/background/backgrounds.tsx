import { Plus } from 'lucide-react'
import BackgroundSelect from './backgroundSelect'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { selectBackground } from '../../utils/selectBackground'


export default function Backgrounds() {
  const [backgrounds, setBackgrounds] = useState([])

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        const response = await axios.get('https://api.unsplash.com/photos', {
          params: {
            client_id: 'fWXNXmqsQgQ5MUlJbXWfIwhnSy-YEWejnDC5vQI6cps',
            page: 4,
          },
        })
        console.log('Ответ от Unsplash API:', response.data)
        const filteredBackgrounds = response.data.filter(
          (img) => img.height < img.width
        )
        setBackgrounds(filteredBackgrounds)
      } catch (error) {
        console.error('Ошибка:', error)
      }
    }

    fetchPhotos()
  }, [])
  return (
    <div className="backgrounds-container">
      {backgrounds.map(
        (img, index) =>
          index < 3 && (
            <BackgroundSelect
              key={img.id}
              src={img.urls.thumb}
              background={img.urls.regular}
              alt={img.alt_description || `Background ${index + 1}`}
              onClick={() => selectBackground(img.urls.regular)}
            />
          )
      )}

      <button className="add-background-button">
        <Plus size={50} />
      </button>
    </div>
  )
}
