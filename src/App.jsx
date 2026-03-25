import React from 'react'

const App = () => {
  let ism = prompt("ismingizni yozing")
  let date = new Date()
  let num = Math.floor(Math.random() * 100)

  let isLight = (date.getHours() > 7 && date.getHours() < 19) ? true : false

  return (
    <body className='m-50 p-15' style={{ backgroundColor: isLight ? "white" : "black", color: isLight ? "black" : "white", border: isLight ? "" : "" }}>
      <div style={{backgroundColor: isLight ? "white" : "gray"}}>
        <h3>Hello my name is: <span className='text-[gold]'> {ism} </span></h3>
        <h3>This is the day: <span className='text-[gold]'>{date.getDate()}.{date.getMonth() + 1}.{date.getFullYear()}</span></h3>
        <h3>A random number from 0 to 100:</h3>
        <h1 className='text-[150px] text-center'>{num}</h1>
      </div>
    </body>
  )
}

export default App