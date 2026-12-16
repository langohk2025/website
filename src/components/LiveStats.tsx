'use client'

import { useEffect, useState } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { P3 } from '@/components/ui/typography'

const STATS_URL = 'https://log.lango.ai/api/v1/public-stats'
const REFRESH_MS = 60_000

type LiveNumbers = {
  onlineNow: number | null
  exercisesLastHour: number | null
}

const emptyNumbers: LiveNumbers = {
  onlineNow: null,
  exercisesLastHour: null,
}

function finiteCount(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null
}

function formatCount(value: number | null) {
  if (value === null) return '–'
  return value.toLocaleString('en-US')
}

export default function LiveStats() {
  const { t } = useLanguage()
  const [stats, setStats] = useState<LiveNumbers>(emptyNumbers)

  useEffect(() => {
    let cancelled = false
    let timer = 0

    async function refresh() {
      if (document.visibilityState === 'hidden') return
      try {
        const response = await fetch(STATS_URL, { cache: 'no-store' })
        if (!response.ok) return
        const data: unknown = await response.json()
        if (!data || typeof data !== 'object') return
        const record = data as Record<string, unknown>
        const onlineNow = finiteCount(record.online_now)
        const exercisesLastHour = finiteCount(record.exercises_completed_last_hour)
        if (cancelled) return
        setStats((prev) => ({
          onlineNow: onlineNow ?? prev.onlineNow,
          exercisesLastHour: exercisesLastHour ?? prev.exercisesLastHour,
        }))
      } catch {
        // Keep the last successful numbers.
      }
    }

    function onVisibility() {
      if (document.visibilityState === 'visible') void refresh()
    }

    void refresh()
    timer = window.setInterval(() => {
      void refresh()
    }, REFRESH_MS)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      cancelled = true
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div className="mt-8 flex flex-col items-center gap-6 border-t border-[rgba(199,126,185,0.28)] pt-6 sm:flex-row sm:justify-center sm:gap-16">
      <LiveStat value={formatCount(stats.onlineNow)} label={t('home.about.live_online')} />
      <LiveStat
        value={formatCount(stats.exercisesLastHour)}
        label={t('home.about.live_exercises_hour')}
      />
    </div>
  )
}

function LiveStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <p className="font-poppins text-[22px] font-medium leading-[1.2] text-brand-500">{value}</p>
      <P3>{label}</P3>
    </div>
  )
}
