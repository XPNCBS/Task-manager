import { db,auth } from "../../api/firebase"
import { useState ,useEffect} from "react"
import { doc,onSnapshot,setDoc } from "firebase/firestore"
import { onAuthStateChanged } from 'firebase/auth'

export default function UserName() { 
     const [name, setName] = useState<string | null>(() => {
    try {
      const cached = localStorage.getItem('name')
      return cached ? JSON.parse(cached) : null
    } catch {
      return null
    }
  })
   const [loading, setLoading] = useState<boolean>(true)
  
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
  
            if (data && data.name) {
              setName(data.name)
              try {
                localStorage.setItem('name', JSON.stringify(data.name))
              } catch {}
            } else {
              setName(null)
              try {
                localStorage.removeItem('name')
              } catch {}
            }
            setLoading(false)
          })
        } else {
          setName(null)
          setLoading(false)
        }
      })
  
      return () => {
        unsubscribeAuth()
        if (unsubscribeSnapshot) unsubscribeSnapshot()
      }
    }, [])
  const handleNameChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const newName = e.target.value
    setName(newName)
    const user = auth.currentUser
    if (user) {
      const userDoc = doc(db, 'users', user.uid)
      await setDoc(userDoc, { name: newName }, { merge: true })
    }
  }

  // while we wait for auth + firestore data, render nothing to avoid flicker
  if (loading && name === null) {
    return null
  }

  return (
    <div className="profile__name">
      <label htmlFor="username" className="profile__label">
        Имя пользователя
      </label>
      <input
        id="username"
        type="text"
        placeholder="Введите ваше имя"
        value={name || ''}
        onChange={handleNameChange}
      />
    </div>
  )
}