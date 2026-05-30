import './App.css'
import useBackgroundImage from './hooks/useBackroungImage'
import RoutesTree from './router'
import useRootBackgroundColors from './hooks/useRootBackgroundColor'



function App() {
  useRootBackgroundColors()

  useBackgroundImage()

  return (
    <>

      <RoutesTree />
    </>
  )
}

export default App
