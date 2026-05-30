import Avatar from 'boring-avatars'
import { db, auth } from '../../api/firebase'
import { onSnapshot, doc } from 'firebase/firestore'
import { onAuthStateChanged } from 'firebase/auth'
import { useEffect, useState } from 'react'

export default function UserAvatar() {
  const [avatar, setAvatar] = useState<string | null>(() => {
    try {
      const cached = localStorage.getItem('avatar')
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

          if (data && data.avatar) {
            setAvatar(data.avatar)
            try {
              localStorage.setItem('avatar', JSON.stringify(data.avatar))
            } catch {}
          } else {
            setAvatar(null)
            try {
              localStorage.removeItem('avatar')
            } catch {}
          }
          setLoading(false)
        })
      } else {
        setAvatar(null)
        setLoading(false)
      }
    })

    return () => {
      unsubscribeAuth()
      if (unsubscribeSnapshot) unsubscribeSnapshot()
    }
  }, [])

  if (loading && avatar === null) {
    return (
      <img
        className="profile__img"
        src="https://avatars.mds.yandex.net/i?id=e539e3f5a343d2827f560f08ede51fa3_l-5248093-images-thumbs&n=13"
        alt="Default avatar"
      />
    )
  }

  return (
    <>
      {avatar ? (
        <Avatar
          name={avatar}
          variant="beam"
          size={40}
        />
      ) : (
        <img
          className="profile__img"
          src="https://avatars.mds.yandex.net/i?id=e539e3f5a343d2827f560f08ede51fa3_l-5248093-images-thumbs&n=13"
          alt="Default avatar"
        />
      )}
    </>
  )
}
