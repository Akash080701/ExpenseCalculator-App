import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import ExpenseCalculator from './ExpenseCalculator.jsx'
import 'tailwindcss';

function App() {
  const [count, setCount] = useState(0)

  return (
      <ExpenseCalculator />
  )
}

export default App
