import SelectAvatar from '../profile/SelectAvatar'
import '../../styles/modals/avatarsModal.css'
import { auth,db } from '../../api/firebase'
import { doc,setDoc } from 'firebase/firestore'


export default function AvatarsModal({ onClose }: { onClose?: () => void }) {
  const avatars = [
    'Leo',
    'Mia',
    'Noah',
    'Ava',
    'Liam',
    'Emma',
    'Oliver',
    'Sophia',
    'Elijah',
    'Isabella',
    'James',
    'Charlotte',
    'Benjamin',
    'Amelia',
    'Lucas',
    'Harper',
    'Henry',
    'Evelyn',
    'Alexander',
    'Abigail',
    'Daniel',
    'Emily',
    'Matthew',
    'Ella',
    'Jackson',
    'Scarlett',
    'Sebastian',
    'Grace',
    'Jack',
    'Chloe',
    'Owen',
    'Victoria',
    'Samuel',
    'Riley',
    'Joseph',
    'Aria',
    'David',
    'Lily',
    'Carter',
    'Aubrey',
    'Wyatt',
    'Zoey',
    'John',
    'Hannah',
    'Luke',
    'Nora',
    'Gabriel',
    'Layla',
    'Isaac',
    'Aurora',
  ]


const handleAvatarSelect = async (avatarName: string) => {
    console.log('Selected avatar:', avatarName)

    const user = auth.currentUser
    if (user) {
      const userDoc = doc(db, 'users', user.uid)
      await setDoc(userDoc, { avatar: avatarName }, { merge: true })
    }

    onClose?.()
  }

  return (
    <div className="avatars-modal" onClick={(e) => e.stopPropagation()}>
      <button
        className="avatars-modal-close-btn"
        onClick={onClose}
        title="Закрыть"
      >
        ✕
      </button>
      <h2 className="avatars-modal-title">выберите аватар</h2>
      <ul className="avatars-modal-grid">
        {avatars.map((avatar) => (
          <li
            key={avatar}
            className="avatars-modal-item"
            onClick={() => handleAvatarSelect(avatar)}
          >
            <div className="avatars-modal-avatar">
              <SelectAvatar
                name={avatar}
                onSelect={() => handleAvatarSelect(avatar)}
              />
            </div>
            <p className="avatars-modal-name">{avatar}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
