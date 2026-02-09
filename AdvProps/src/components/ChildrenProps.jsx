import React from 'react'

function Card({children,title,color = 'blue'})
{
   const colreClasses= {
    blue:'border-blue-500 bg-blue-500',
    green:'border-green-500 bg-green-500',
    orange:'border-orange-500 bg-orange-500',
   }
   return(
    <div className={`border-l-4 rounded-lg shadow-md ${colreClasses[color]}`}>
      {title && <h3 className='text-xl font-bold mb-3 text-gray-600 px-1 py-2'>{title}</h3>}
      <div className='text-gray-700'>{children}</div>
    </div>
   )
}

function Container({children,layout='vertical'}){
  const layoutClasses = {
    vertical : "flex flex-col space-y-4",
    horizonatl: "flex flex-row flex-wrap gap-4",
    grid: "grid grid-cols-1 md:grid-cols-2 gap-4"
  }
  return(
    <div className={`${layoutClasses[layout]}`}>{children}</div>
  )

}
function ChildrenProps() {
  return (
     <section className='px-2 bg-white text-gray-700 rounded-xl shadow-lg w-[70%] pb-10 flex flex-col items-center gap-4 '>
     <h2 className='text-3xl'>Children props</h2>
     <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nisi molestiae fuga animi, veniam quam pariatur natus atque consequuntur eaque distinctio debitis illo magni autem consequatur odit ea aspernatur ullam neque.</p>
     <div className='px-1 py-2'>
       <div>
        <h3 className='text-black text-2xl mb-2'>Card components with children</h3>
        <Container layout='grid'>
          <Card color='green'>
            <h1>hello</h1>
            <h1>Muqeet</h1>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Repellendus eligendi quia hic explicabo ad nostrum, excepturi ipsam voluptates, minima placeat labore illum nesciunt reiciendis distinctio eos mollitia delectus! Repellat, beatae!</p>
          </Card>
           <Card>
            <h1>hello</h1>
            <h1>Muqeet</h1>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Repellendus eligendi quia hic explicabo ad nostrum, excepturi ipsam voluptates, minima placeat labore illum nesciunt reiciendis distinctio eos mollitia delectus! Repellat, beatae!</p>
          </Card>
           <Card color='orange'>
            <h1>hello</h1>
            <h1>Muqeet</h1>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Repellendus eligendi quia hic explicabo ad nostrum, excepturi ipsam voluptates, minima placeat labore illum nesciunt reiciendis distinctio eos mollitia delectus! Repellat, beatae!</p>
          </Card>
            <Card title={"This is a button"}>
             <button className='w-[90%] text-left bg-white h-10 rounded-2xl px-4 text-2xl '>
              Click me  
             </button>
              <button className='w-[90%] text-left bg-orange-500 h-10 rounded-2xl px-4 text-2xl mt-10 text-white '>
              Click me  
             </button>
            </Card>
        </Container>
       </div>
     </div>
     </section>
   )
}

export default ChildrenProps