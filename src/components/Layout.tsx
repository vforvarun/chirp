import { useEffect } from 'react'
import { Outlet, useLocation, Navigate } from 'react-router-dom'
import { useStore } from '../lib/store'
import { configureVoice, stopSay, unlockAudio } from '../lib/voice'
import { releaseMic } from '../lib/mic'
import { StickerReward } from './kid'

export function Layout() {
  const profile = useStore((s) => s.profile)
  const loc = useLocation()
  useEffect(() => configureVoice(profile.voice === 'natural', profile.rate), [profile.voice, profile.rate])
  useEffect(() => {
    const unlock = () => unlockAudio()
    window.addEventListener('pointerdown', unlock, { once: true })
    return () => window.removeEventListener('pointerdown', unlock)
  }, [])
  // stop talking and free the microphone when changing screens
  useEffect(() => {
    window.scrollTo(0, 0)
    return () => {
      stopSay()
      releaseMic()
    }
  }, [loc.pathname])
  if (!profile.setup && loc.pathname !== '/welcome') return <Navigate to="/welcome" replace />
  return (
    <>
      <Outlet />
      <StickerReward />
    </>
  )
}
