import BackgroundSelect from '../background/backgroundSelect'
import { backgrounds } from '../../utils/backgrounds'
import { useEffect, useRef, useState } from 'react'
import { selectBackground } from '../../utils/selectBackground'


const STEP = 8
interface Background {
  searchQuery: string
}

export default function BackgroundGallery({ searchQuery }: Background) {
  const [visibleCount, setVisibleCount] = useState(STEP)
  const loaderRef = useRef<HTMLLIElement | null>(null)

  useEffect(() => {
    if (!loaderRef.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisibleCount((prev) => Math.min(prev + STEP, backgrounds.length))
        }
      },
      {
        rootMargin: '100px', // подгружаем заранее
      }
    )

    observer.observe(loaderRef.current)

    return () => observer.disconnect()
  }, [backgrounds.length])

  const filteredBackgrounds = backgrounds.filter((bg) =>
    bg.name.toLowerCase().includes(searchQuery.toLowerCase())
  )
  return (
    <ul className="backgrounds-list-modal-list">
      {filteredBackgrounds.slice(0, visibleCount).map((background) => (
        <li key={background.id}>
          <BackgroundSelect
            key={background.id}
            src={background.imageUrl}
            background={background.background}
            onClick={() => selectBackground(background.background,background.name)}
          />
          <p>{background.name}</p>
        </li>
      ))}
      <li ref={loaderRef} style={{ height: 1 }} />
    </ul>
  )
}
