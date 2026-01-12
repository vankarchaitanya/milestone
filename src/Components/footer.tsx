import {Facebook,Instagram,Youtube} from 'lucide-react'
const footer = () => {
  return (
    <div className="w-full  p-4 
    bg-[var(--footer_bg)] shadow-md 
   text-md height-[60px] gap-8 
    ">

    <div className="flex flex-col items-between justify-center">
      <h1 className="text-white font-bold text-2xl">MileStone</h1>
      <div className="flex flex-row justify-end">
        <Facebook className="inline m-2 text-white cursor-pointer"/>
        <Instagram className="inline m-2 text-white cursor-pointer"/>
        <Youtube className="inline m-2 text-white cursor-pointer"/>
      </div>
    </div>
      <h1 className="text-white font-bold text-md text-center">© 2024 MileStone. All rights reserved.</h1>

    </div>
  )
}

export default footer