import React from 'react'
import BasicProps from './components/BasicProps'
import RefProps from './components/RefProps'
import ChildrenProps from './components/ChildrenProps'
import ComplexProps from './components/ComplexProps'
import ThemeTOggler from './components/ThemeTOggler'


function Navigation() {

  const section = [
    { id: 'basic', label: 'Basic Props' },
    { id: 'ref', label: 'ref Props' },
    { id: 'children', label: 'children Props' },
    { id: 'complex', label: 'complex Props' },
    { id: 'theme', label: 'theme Props' }
  ]

  return (
    <div className='w-full h-15 sticky top-2'>
      <div className='flex items-center justify-center gap-2.5'>
        {section.map((item) => (
          <button className={`rounded-xl px-3 py-2 bg-pink-900 text-white text-xl mt-2 hover:bg-white hover:text-pink-900 border-2 border-white border-dotted`} key={item.id}>{item.label}</button>
        ))}
      </div>

    </div>
  )
}

function AppContent() {
  return (
    <div className={`min-h-screen bg-gray-800`}>
      <Navigation />
      <div className='mx-auto px-4 py-8 text-white flex flex-col items-center justify-center gap-5'>
        <header className='text-center mb-12 '>
          <h1 className='text-5xl font-bold mb-4 '>React props explained</h1>
          <p className='text-pink-900 text-xl underline'>A comprehensive guid to understanding props in react</p>
        </header>
        <BasicProps />
        <ChildrenProps/>
      </div>
    </div>
  )
}
function App() {
  return (
    <div>
      <AppContent />
      

    </div>

  )
}

export default App