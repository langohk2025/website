'use client'

import { useEffect, useMemo, useState } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'

const STATS_URL = 'https://log.lango.ai/api/v1/public-stats'
const REFRESH_MS = 60_000
const ROTATE_MS = 4_500
const FADE_MS = 450
const SHOW_SCHOOLS = true

type StatsRecord = Record<string, unknown>

const DEMO: StatsRecord = {
  ok: true,
  online_now: 0,
  exercises_completed_last_hour: 13,
  students_active_today: 83,
  exercises_completed_today: 371,
  answers_today: 1307,
  students_active_last_7_days: 761,
  answers_last_7_days: 52452,
  exercises_completed_last_30_days: 57478,
  schools_active_last_30_days: 11,
  exercises_completed_all_time: 113522,
  students_all_time: 2301,
}

function finiteCount(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null
}

function formatCount(value: number) {
  return Math.round(value).toLocaleString('en-US')
}

function fill(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? '')
}

function line(
  t: (key: string) => string,
  key: string,
  value: number | null,
  min: number,
  extra?: Record<string, number | null>,
) {
  if (value === null || value < min) return null
  const values: Record<string, string> = { count: formatCount(value) }
  if (extra) {
    for (const [name, extraValue] of Object.entries(extra)) {
      if (extraValue === null) return null
      values[name] = formatCount(extraValue)
    }
  }
  return fill(t(key), values)
}

function buildTickerMessages(data: StatsRecord, t: (key: string) => string) {
  const n = (key: string) => finiteCount(data[key])
  return [
    line(t, 'home.about.ticker.all_time_exercises', n('exercises_completed_all_time'), 1000),
    line(t, 'home.about.ticker.all_time_students', n('students_all_time'), 100),
    line(
      t,
      'home.about.ticker.schools',
      SHOW_SCHOOLS ? n('schools_active_last_30_days') : 0,
      2,
    ),
    line(t, 'home.about.ticker.week', n('students_active_last_7_days'), 50, {
      answers: n('answers_last_7_days'),
    }),
    line(t, 'home.about.ticker.month', n('exercises_completed_last_30_days'), 1000),
    line(t, 'home.about.ticker.today', n('exercises_completed_today'), 50, {
      students: n('students_active_today'),
    }),
    line(t, 'home.about.ticker.answers_today', n('answers_today'), 500),
    line(t, 'home.about.ticker.hour', n('exercises_completed_last_hour'), 100),
    line(t, 'home.about.ticker.online', n('online_now'), 5),
  ].filter((message): message is string => message !== null)
}

export default function LiveStats() {
  const { t } = useLanguage()
  const [snapshot, setSnapshot] = useState<StatsRecord | null>(null)
  const [index, setIndex] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [reduced, setReduced] = useState(false)
  const messages = useMemo(
    () => (snapshot ? buildTickerMessages(snapshot, t) : []),
    [snapshot, t],
  )
  const text = messages.length ? messages[index % messages.length] : ''

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  useEffect(() => {
    let cancelled = false
    let timer = 0
    const demo = new URLSearchParams(window.location.search).has('demo')

    async function refresh() {
      if (document.visibilityState === 'hidden') return
      try {
        let data: unknown = DEMO
        if (!demo) {
          const response = await fetch(STATS_URL, { cache: 'no-store' })
          if (!response.ok) return
          data = await response.json()
        }
        if (cancelled || !data || typeof data !== 'object') return
        const record = data as StatsRecord
        if (record.ok !== true) return
        if (!buildTickerMessages(record, () => '{count}').length) return
        setSnapshot(record)
      } catch {
        // Keep the last successful messages.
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

  useEffect(() => {
    if (messages.length < 2) return
    let fadeTimer = 0
    const timer = window.setInterval(() => {
      if (document.hidden) return
      setLeaving(true)
      fadeTimer = window.setTimeout(() => {
        setIndex((current) => current + 1)
        setLeaving(false)
      }, reduced ? 0 : FADE_MS)
    }, ROTATE_MS)

    return () => {
      window.clearInterval(timer)
      window.clearTimeout(fadeTimer)
      setLeaving(false)
    }
  }, [messages.length, reduced])

  if (!text) return null

  return (
    <div
      className="mt-8 flex min-h-[3.2em] items-center justify-center border-t border-[rgba(199,126,185,0.28)] px-4 pt-6 text-center"
      role="status"
      aria-live="off"
    >
      <p
        className={`max-w-[40rem] font-poppins text-[1.15rem] font-semibold leading-snug text-brand-500 transition-[opacity,transform] duration-[450ms] ease-out motion-reduce:transition-none ${
          leaving ? 'translate-y-1.5 opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        {text}
      </p>
    </div>
  )
}
