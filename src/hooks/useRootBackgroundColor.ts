
import { useEffect } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth,db } from '../api/firebase'
import { doc, onSnapshot } from 'firebase/firestore'


export default function useRootBackgroundColors() {
  
  
   useEffect(() => {
   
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
  
            if (data && data.backgroundColor) {
              try {
                
                localStorage.setItem('selectedBackgroundColor', data.backgroundColor)

                // preload full image and swap when ready

              } catch {}
            } else {
              
              try {
                localStorage.removeItem('selectedBackgroundColor')
              } catch {}
            }
           
          })
        } else {
               localStorage.removeItem('selectedBackgroundColor')
        }
      })
  
      return () => {
        unsubscribeAuth()
        if (unsubscribeSnapshot) unsubscribeSnapshot()
      }
    }, [])}