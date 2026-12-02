import { Terminal } from './apps/terminal/Terminal'
import { Desktop } from './os/desktop/Desktop'
import './App.css'

function App() {
  return <Desktop renderTerminal={() => <Terminal />} />
}

export default App
