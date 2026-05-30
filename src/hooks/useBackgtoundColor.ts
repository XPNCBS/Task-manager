import { create } from 'zustand'
import { auth, db } from '../api/firebase'
import { doc, setDoc } from 'firebase/firestore'

interface ColorState {
  color: string
  setColor: (color: string) => void
}
const useBackgtoundColor = create<ColorState>((set) => ({
  color:  localStorage.getItem('selectedBackgroundColor') ? localStorage.getItem('selectedBackgroundColor') as string : 'rgba(31, 41, 55, 0.5)',
  setColor: (color: string) => set({ color }),
  
  
}))
export default useBackgtoundColor
