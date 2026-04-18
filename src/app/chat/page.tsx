'use client'

import ChatBot from '@/components/chatBot'
import { useTheme } from '@/context/ThemeContext'

export default function ExPage() {
  const { theme } = useTheme()

  return (
    <div className="">
      <div className="bg-red-500/40 text-red-500 p-4 grid place-content-center">
        Le chat n'est pas disponible pour le moment!
      </div>
      <div className=" hidden">

    <ChatBot/>
      </div>
    </div>
  )
}