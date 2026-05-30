import { ColorPicker, useColor } from 'react-color-palette'
import ModalWrap from './modalWrap'
import useBackgtoundColor from '../../hooks/useBackgtoundColor'
import { auth, db } from '../../api/firebase'
import { doc, setDoc } from 'firebase/firestore'
import 'react-color-palette/css'
interface BackgroundsColorsModalProps {
  setIsOpen: (isOpen: boolean) => void
}
export default function BackgroundsColorsModal({ setIsOpen }: BackgroundsColorsModalProps) {
  const backgroundColor = useBackgtoundColor((state) => state.color)
  const [color, setColor] = useColor(backgroundColor)
  const handleChange = async (color: any) => {
        console.log('Selected color:', color.hex)
        
        
    setColor(color)
    useBackgtoundColor.setState({ color: color.hex })
  }
  const handleClose = async () => {   
      const user = auth.currentUser
        if (user) {
          const userDoc = doc(db, 'users', user.uid)
          await setDoc(userDoc, { backgroundColor: color.hex }, { merge: true })
        }
  }

  return <ModalWrap setIsOpen={setIsOpen} onClose={handleClose} ><ColorPicker color={color} onChange={handleChange} /></ModalWrap>
}
