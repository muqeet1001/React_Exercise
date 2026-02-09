import React, { useState } from 'react'

function Button({ text, color, size = "big", disabled,onClick }) {
  return (
    <button
    onClick={onClick}
      disabled={disabled}
      className={`px-6 py-2 rounded-lg font-medium transition-all duration-300
      ${size === 'small' ? 'text-sm px-4 py-1' : 'text-lg px-8 py-3'}
      ${color === 'pri' ? ' bg-blue-500 hover:bg-blue-600 text-white' : ' bg-green-500 hover:bg-green-600 text-black'}
      ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
      `}
    >
      {text}
    </button>
  )
}
function BasicProps() {
  const [click, setClick] = useState(0);
  function onClick(){
    setClick((prev)=>prev+1)
  }
  return (
    <section className='p-8 bg-white rounded-xl shadow-2xl text-neutral-700 '>
      <h2 className='text-2xl'>Basic Props <span>{click}</span></h2>
      <p className='text-sm'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Suscipit enim ut itaque quaerat provident in est quo animi fuga consequatur!</p>
      
      <div>
        <h3 className='mx-2 my-2'>Differnt Colore</h3>
        <div className='flex flex-wrap gap-3 text-neutral-600'>
          <Button
            text="Primary button"
            color="pri"
             
            onClick= {onClick}
            disabled={true}
          />
          <Button
            text="Secondry button"
            color="sec"
            size="big"
            onClick= {onClick}
          />
          <Button
            text="Primary button"
            color="pri"
            size={"small"}
            onClick= {onClick}
          />
          <Button
            text="Secondry button"
            color="sec"
            size="big"
            onClick= {onClick}
          />
        </div>
      </div>
    </section>
  )
}

export default BasicProps