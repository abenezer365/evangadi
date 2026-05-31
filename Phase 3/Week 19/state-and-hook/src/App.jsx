import Counter from './components/Counter'
import StateHook from './components/StateHook'
import EffectHook from './components/EffectHook'
import { CountData } from './components/StateHook'
import './App.css'



function App() {

  return (
    <>
      <h1 className='bg'>React States Exercise</h1>
      <Counter />
      <h1 className='bg'>useEffect Hooks Practice</h1>
      <EffectHook /> 
      <h1 className='bg'>useState Hooks Practice</h1>
      <StateHook />
    </>
  )
}

export default App
