

interface BackgroundSelectProps {
  src: string
  alt: string
  background: string
  onClick: () => void
}

export default function BackgroundSelect({
  src,
  alt,
  background,
  onClick,
}: BackgroundSelectProps) {

  return (
    <img
      src={src}
      alt={alt}
      className="background-image"
      onClick={onClick}
    />
  )
}
