import Description from "./components/Description.jsx"
import Name from "./components/Name.jsx"
import Price from "./components/Price.jsx"
import Image from "./components/Image.jsx"
import Button from './components/Button.jsx'
const firstName = "Wassim"
export default function App() {
  return <div className='min-h-screen bg-zinc-950 flex items-center justify-center flex-col gap-6'>
    <div className='bg-zinc-900 w-80 rounded-2xl shadow-2xl overflow-hidden border border-zinc-800'>
      <Image />
      <div className='p-4 gap-1.5 flex flex-col border-t border-blue-500'>
        <Name />
        <Price />
        <Description />
        <Button />
      </div>
    </div>
    <div className='flex items-center justify-center gap-3'>
      <p className="text-white text-lg">{firstName ? `Hello, ${firstName}!` : "Hello, there!"}</p>
      {firstName && <img className='w-20 h-20 rounded-full' src={`https://api.dicebear.com/9.x/lorelei/svg?seed=${firstName}`} alt="avatar" />}
    </div>
    
  </div>
}
