import { Chrome } from 'lucide-react'
import { auth, googleProvider } from '../../api/firebase'
import { signInWithPopup } from 'firebase/auth'

export default function GoogleLoginButton() {
  const handleGoogleLogin = async () => {
    const result = await signInWithPopup(auth, googleProvider)
    const user = result.user
    console.log('User info:', user)
  }
  return (
    <button
      type="button"
      className="oauth__button oauth__button--google"
      onClick={handleGoogleLogin}
      aria-label="Вход через Google"
    >
      <Chrome size={20} />
      <span>Google</span>
    </button>
  )
}
