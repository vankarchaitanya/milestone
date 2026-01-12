import goal from '../assets/goal.jpg';
import {Bell,  CheckSquare, Goal} from 'lucide-react'
const home = () => {
  return (
    <>
      <div className='flex gap-4 justify-center 
      items-center mt-0 mb-10 bg-[#003459] p-10 rounded-lg'>
      <div className="flex-2 max-w-lg">
        <h1 className="text-4xl font-bold mb-4
         font-[poppins] font-semibold text-white ">
          Transform your productivity with MileStone: Task Management Redefined
        </h1>
        <p className="text-lg 
        font-[Inter] text-white opacity-80">
MileStone is a powerful task management tool that helps you organize, prioritize, and complete your to-do list effortlessly boosting productivity for professionals, students, and anyone managing daily tasks.
        </p>
      </div>
      <div className="">
        <img src={goal} className="w-120 h-96 rounded-lg  "
        alt="goal image" />
      </div>
    </div>
    {/* key features */}
    <div>
       <h1 className="text-4xl font-bold mb-4
         font-[poppins] font-semibold text-white text-center">Key Features</h1>
       <div className='flex flex-row flex-wrap gap-4 mx-20 my-10'>
        <div className='flex flex-col items-center justify-center
        bg-[var(--header_bg)] p-6 rounded-lg shadow-lg w-96 h-60'>
          <CheckSquare className="inline m-2 text-white cursor-pointer size-18"/>
          <h2 className='font-[poppins] font-semibold text-white text-lg '>Task Planner</h2>
          <p className='font-[Inter] text-white text-md '>
Create, organize, and prioritize tasks with ease using our intuitive task planner.
          </p>
        </div>
        <div className='flex flex-col items-center justify-center
        bg-[var(--header_bg)] p-6 rounded-lg shadow-lg w-96 h-60'>
          <Goal className="inline m-2 text-white cursor-pointer size-18"/>
          <h2 className='font-[poppins] font-semibold text-white text-lg '>Goal Settings</h2>
          <p className='font-[Inter] text-white text-md '>
Set and track your personal and professional goals to stay motivated and focused.
          </p>
        </div>
        <div className='flex flex-col items-center justify-center
        bg-[var(--header_bg)] p-6 rounded-lg shadow-lg w-96 h-60'>
          <Bell className="inline m-2 text-white cursor-pointer size-18"/>
          <h2 className='font-[poppins] font-semibold text-white text-lg '>Smart Reminders</h2>
          <p className='font-[Inter] text-white text-md '>Never miss important deadlines with our smart reminder system. Set up notifications for tasks, goals, and important events.</p>
        </div>
       </div>
    </div>
    {/*cons of software */}
    <div>
      <h1 className="text-4xl font-bold mb-4
         font-[poppins] font-semibold text-white text-center"> Why Choose MineStone Pro</h1>
      <div >
        <ul  >
          <li >Comprehensive task management</li>
          <li >Easy to use interface</li>
          <li >Customizable task views</li>
          <li >Seamless collaboration features</li>
          <li >Robust security measures</li>
        </ul>
      </div>
    </div>
    {/* downloads and other things */}
    <div className='flex flex-row flex-wrap items-center justify-center 
    items-center gap-10 my-20 bg-[var(--header-text)] p-20'>
      <div className='flex flex-col items-center justify-center
        bg-[var(--bg-primary)] p-6 rounded-lg shadow-lg w-60 h-60'>
       <h1 className='font-[poppins] font-semibold text-[var(--header-bg)] text-4xl '>50K+</h1>
       <p className='font-[Inter] text-[var(--header-bg)] text-xl '>Active Users</p>
      </div>
            <div className='flex flex-col items-center justify-center
        bg-[var(--bg-primary)] p-6 rounded-lg shadow-lg w-60 h-60'>
       <h1 className='font-[poppins] font-semibold text-[var(--header-bg)] text-4xl '>1M+</h1>
       <p className='font-[Inter] text-[var(--header-bg)] text-xl '>Tasks Completed</p>
      </div>
      <div className='flex flex-col items-center justify-center
        bg-[var(--bg-primary)] p-6 rounded-lg shadow-lg w-60 h-60'>
       <h1 className='font-[poppins] font-semibold text-[var(--header-bg)] text-4xl '>98%</h1>
       <p className='font-[Inter] text-[var(--header-bg)] text-xl '>Satisfaction Rate</p>
      </div>
      <div className='flex flex-col items-center justify-center
        bg-[var(--bg-primary)] p-6 rounded-lg shadow-lg w-60 h-60'>
       <h1 className='font-[poppins] font-semibold text-[var(--header-bg)] text-4xl '>24/7</h1>
       <p className='font-[Inter] text-[var(--header-bg)] text-xl '>Support</p>
      </div>
    </div>
    {/* download now */}
    <div className='bg-[var(--bg-primary)] p-20 flex flex-col 
    items-center justify-center gap-10 mb-20'>
      <h1 className="text-4xl font-bold mb-4
         font-[poppins] font-semibold text-[var(--header_bg)]">Download MileStone Pro Today and Boost Your Productivity!</h1>  
      <p className='text-lg font-[Inter] text-[var(--header_bg)]'>Join thousands of users who have transformed their productivity with MileStone Pro</p>
      <button className='bg-[var(--header_bg)] w-60 h-10
       text-white text-center p-2 rounded'>Login now</button>
    </div>
    </>
  )
}

export default home