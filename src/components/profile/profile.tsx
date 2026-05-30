import useBackgtoundColor from '../../hooks/useBackgtoundColor'
import { UserPen } from 'lucide-react'
import { Mail } from 'lucide-react'
import LogOutButton from '../auth/logOutButton'
import AvatarsModal from '../modals/AvatarsModal'
import ModalWrap from '../modals/modalWrap'
import { useState } from 'react'
import UserAvatar from '../user/userAvatar'
import UserName from '../user/userName'

export default function Profile() {
  const color = useBackgtoundColor((state) => state.color)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const openModal = () => setIsModalOpen(true)
  return (
    <>
      <div className="profile" style={{ backgroundColor: color }}>
        <div className="profile__head">
          <h2 className="Profile__title">Профиль</h2>
          <LogOutButton/>
        </div>
        <div className="profile__setting">
          <div className="profile__photo">
            <UserAvatar />
            <div className="flex flex-col ml-5 text-base">
              <button className="img-action" onClick={openModal}>
                Выбрать аватар
              </button>
              <button className="img-action">Удалить аватар</button>
            </div>
          </div>
         
          <UserName />
          <ul className="profile__setting-list">
            <li className="profile__setting-change">
              <UserPen color="white" size={20} />
              Сменить пароль
            </li>
            <li className="profile__setting-change">
              {' '}
              <Mail color="white" size={20} />
              Сменить e-mail
            </li>
          </ul>
        </div>
      </div>
      {isModalOpen && (
        <ModalWrap setIsOpen={setIsModalOpen}>
          <AvatarsModal onClose={() => setIsModalOpen(false)} />
        </ModalWrap>
      )}
    </>
  )
}
