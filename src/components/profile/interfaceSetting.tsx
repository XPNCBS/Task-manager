import { Image, Palette } from 'lucide-react'
import '../../styles/interfaceSetting.css'
import Backgrounds from '../background/backgrounds'
import useBackgtoundColor from '../../hooks/useBackgtoundColor'
import BackgroundsColorsModal from '../modals/backgroundsColorsModal'
import ModalWrap from '../modals/modalWrap'
import BackgroundsListModal from '../modals/backgroundsListModal'
import { useEffect, useState } from 'react'

export default function InterfaceSetting() {
  const color = useBackgtoundColor((state) => state.color)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const openModal = () => setIsModalOpen(true)

  const [isImgModalOpen, setIsImgModalOpen] = useState(false)
  const openImgModal = () => setIsImgModalOpen(true)

  const [backgroundName, setBackgroundName] = useState('')
  useEffect(() => {
    const data = localStorage.getItem('selectedBackground')
    if (data) {
      const selectedBackground = JSON.parse(data)
      setBackgroundName(selectedBackground.name)
    }
  }, [])

  
  return (
    <>
      <section className="interfaceSetting" style={{ backgroundColor: color }}>
        <h2 className="interfaceSetting_title">Внешний вид системы</h2>
   
        <div className="interfaceSetting_settings">
          <div className="interfaceSetting_settings-item">
            <p className="interfaceSetting_settings-label">
              изображение на фоне:
            </p>
            <p className="interfaceSetting_settings-select"  onClick={openImgModal}>
              <Image size={18} />
              {backgroundName}
            </p>
          </div>
          <div className="interfaceSetting_settings-item" onClick={openModal}>
            <p className="interfaceSetting_settings-label" >
              Выбрать цвет фона
            </p>
            <p className="interfaceSetting_settings-select">
              <Palette size={18} />
              {color}
            </p>
          </div>
        </div>
        <div className="interfaceSetting_background">
          <Backgrounds />
        </div>
      </section>
      {isModalOpen && <BackgroundsColorsModal setIsOpen={setIsModalOpen} />}
      {isImgModalOpen && (
        <ModalWrap setIsOpen={setIsImgModalOpen}>
          <BackgroundsListModal />
        </ModalWrap>
      )}
    </>
  )
}
