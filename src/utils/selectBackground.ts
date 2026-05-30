import { auth ,db} from '../api/firebase'
import { doc, setDoc } from 'firebase/firestore'


 export const selectBackground =  async (backgroundLink: string,name: string) => {
    try {
      // try to show a smaller variant first for faster paint
      const thumb = backgroundLink.replace(/w=\d+/g, 'w=400')
      document.body.style.background = `url(${thumb}) center/cover no-repeat`
    } catch {}

    // preload full image and swap when ready
    const background = { backgroundLink: backgroundLink, name: name }
    const img = new Image()
    img.src = backgroundLink
    img.onload = async () => {
      try {
        document.body.style.background = `url(${backgroundLink}) center/cover no-repeat`
      } catch {}
      try {
        localStorage.setItem('selectedBackground', JSON.stringify(background))
      } catch {}

      const user = auth.currentUser
      if (user) {
        const userDoc = doc(db, 'users', user.uid)
        await setDoc(userDoc, { background: background }, { merge: true })
      }
    }
    img.onerror = () => {
      // fallback: still store and attempt to set full URL
      try {
        localStorage.setItem('selectedBackground', JSON.stringify(background))
        document.body.style.background = `url(${backgroundLink}) center/cover no-repeat`
      } catch {}
    }
    
    
  }