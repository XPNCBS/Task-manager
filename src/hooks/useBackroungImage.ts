
import { useEffect } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth,db } from '../api/firebase'
import { doc, onSnapshot } from 'firebase/firestore'


export default function useBackgroundImage() {
  
  
   useEffect(() => {
    const applyFastBackground = (raw: string | null) => {
      if (!raw) return
      let bg = raw
      try {
        // stored value may be JSON.stringify'ed or plain string
        const parsed = JSON.parse(raw)
        if (typeof parsed === 'string') bg = parsed
      } catch {}

      // try to use a smaller variant for quick paint (Unsplash pattern)
      const thumb = bg.replace(/w=\d+/g, 'w=400')

      try {
        document.body.style.background = `url(${thumb}) center/cover no-repeat`
      } catch {}
    }

    // apply local cached background quickly before auth snapshot
    try {
      const stored = localStorage.getItem('selectedBackground')
      applyFastBackground(stored)
    } catch {}

      let unsubscribeSnapshot: (() => void) | null = null
  
      const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
        if (unsubscribeSnapshot) {
          unsubscribeSnapshot()
          unsubscribeSnapshot = null
        }
  
        if (user) {
          const userDocRef = doc(db, 'users', user.uid)
          unsubscribeSnapshot = onSnapshot(userDocRef, (snapshot) => {
            const data = snapshot.data()
  
            if (data && data.background) {
              try {
                // store as plain string for quick retrieval
                localStorage.setItem('selectedBackground',JSON.stringify(data.background))

                // preload full image and swap when ready
                const img = new Image()
                img.src = data.background
                img.onload = () => {
                  try {
                    document.body.style.background = `url(${data.background.backgroundLink}) center/cover no-repeat`
                  } catch {}
                }
                img.onerror = () => {
                  try {
                    document.body.style.background = `url(${data.background.backgroundLink}) center/cover no-repeat`
                  } catch {}
                }
              } catch {}
            } else {
              
              try {
                localStorage.removeItem('selectedBackground')
              } catch {}
            }
           
          })
        } else {
  document.body.style.background = ''
        }
      })
  
      return () => {
        unsubscribeAuth()
        if (unsubscribeSnapshot) unsubscribeSnapshot()
      }
    }, [])}