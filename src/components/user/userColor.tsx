
import { db, auth } from '../../api/firebase'
import { onSnapshot, doc } from 'firebase/firestore'
import { onAuthStateChanged } from 'firebase/auth'
import { useEffect, useState } from 'react'

export default function UserColor() {
  const [color, setColor] = useState<string | null>(() => {
    try {
      const cached = localStorage.getItem('selectedBackground')
      return cached ? cached : null
    } catch {
      return null
    }
  })}, 
  return(

  )
