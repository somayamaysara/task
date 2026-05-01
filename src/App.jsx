import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import Counter from './counter'
import Task from './task'

function App() {
  return (
    <>
    <Task/>
    <Counter/>
    </>
  )
}

export default App
