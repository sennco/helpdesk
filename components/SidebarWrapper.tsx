'use client'

import { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import { getTickets } from '@/lib/store'

export default function SidebarWrapper() {
  const [openCount, setOpenCount] = useState(0)

  useEffect(() => {
    const tickets = getTickets()
    const count = tickets.filter((t) => t.status === 'aberto').length
    setOpenCount(count)
  }, [])

  return <Sidebar openCount={openCount} />
}
