'use server'

import { FootballClubTable } from '@/components/FootballClubTable'
import { Suspense } from 'react'


export default async function Home() {
  return (
    <main className="min-h-screen bg-gray-900 text-gray-100 p-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-purple-400 mb-2">EnglishFootball Clubs with PPR</h1>
        <p className="text-center text-gray-400 mb-6">or at least most of them</p>
        <Suspense fallback={<div>loading football club table...</div>}>
          <FootballClubTable />
        </Suspense>
      </div>
    </main>
  )
}