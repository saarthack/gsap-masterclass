
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'

const App = () => {

  useGSAP(function(){
    gsap.to('h1',{
      x:200
    })
  })

  return (
    <div>
      <h1>Hello</h1>
    </div>
  )
}

export default App