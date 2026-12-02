'use client'
import { useEffect } from 'react'
import { seedDemoData } from '../lib/seedData'

export default function AppInit({ children }) {
  useEffect(() => {
    seedDemoData()
  }, [])
  return children
}
