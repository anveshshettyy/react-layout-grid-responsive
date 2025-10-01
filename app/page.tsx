'use client'

import dynamic from 'next/dynamic'

const GridSync = dynamic(() => import('../components/GridSync'), { ssr: false })

export default function Home() {
  return (
    <main style={{ padding: 20 }}>
      <h1>React Grid Layout </h1>
      

      <GridSync />
    </main>
  )
}