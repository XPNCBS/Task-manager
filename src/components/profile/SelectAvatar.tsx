import Avatar from 'boring-avatars'

interface SelectAvatarProps {
  name: string
  onSelect?: () => void
}

export default function SelectAvatar({ name, onSelect }: SelectAvatarProps) {
  return (
    <Avatar
      onClick={(e) => {
        e.stopPropagation()
        onSelect?.()
      }}
      size={50}
      name={name}
      variant="beam"
    />
  )
}