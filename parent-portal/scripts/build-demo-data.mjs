#!/usr/bin/env node
import { VOCABULARY_PROGRESS_DEMO } from './vocabulary-progress-demo.mjs'
/**
 * Builds demo-bundle.json from LangoHome JSON files + demo vocabulary/activity fixtures.
 * No Railway backend required — parent.lango.ai runs fully on hardcoded demo data.
 */

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const portalRoot = resolve(here, '..')
const websiteRoot = resolve(portalRoot, '..')
const langoHomeDir = resolve(
  process.env.LANGO_HOME_DIR || join(websiteRoot, '..', 'LangoHome'),
)

function readJson(path, fallback = {}) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'))
  } catch {
    console.warn(`Warning: could not read ${path}, using fallback`)
    return fallback
  }
}

function daysAgo(n) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  d.setHours(10, 30, 0, 0)
  return d.getTime()
}

function dateStr(daysBack = 0) {
  const d = new Date()
  d.setDate(d.getDate() - daysBack)
  return d.toISOString().slice(0, 10)
}

function buildVocabulary(username, words) {
  return words.map((word, i) => ({
    id: i + 1,
    username,
    code: word.code || null,
    pairId: null,
    word: word.text,
    content: word.text,
    audioUrl: null,
    source: word.source || 'smartpen',
    learnedAt: word.daysAgo != null ? daysAgo(word.daysAgo) : daysAgo(i),
    metadata: word.code ? { code: word.code, content: word.text } : null,
  }))
}

function buildSuggestions(profile, words) {
  const name = profile.childName || profile.nickname || 'your child'
  const samples = words.slice(0, 3).map((w) => w.text)
  return {
    ok: true,
    generated: true,
    words: words.map((w, i) => ({
      id: i + 1,
      username: profile._username,
      word: w.text,
      content: w.text,
      source: w.source || 'smartpen',
      learnedAt: daysAgo(w.daysAgo ?? i),
    })),
    suggestions: {
      summary: `${name} recently wrote ${words.length} words with the smartpen${samples.length ? `, including ${samples.join(', ')}` : ''}. Try these conversation starters at home.`,
      generalTips: [
        'Ask one word at a time — short chats work better than long drills.',
        'Praise effort, not perfection — confidence matters more than perfect spelling.',
      ],
      wordSuggestions: words.slice(0, 6).map((w) => ({
        word: w.text,
        questions: [
          `Can you use "${w.text}" in a sentence about your day?`,
          `What does "${w.text}" mean? Can you explain it to me?`,
          `When did you learn "${w.text}" — was it at school or with Uncle Tommy?`,
        ],
        activityTip: `Write "${w.text}" once on paper, then say it out loud together.`,
      })),
    },
  }
}

function sessionAt(daysAgo, hour, minute) {
  const d = new Date()
  d.setDate(d.getDate() - daysAgo)
  d.setHours(hour, minute, 0, 0)
  return d.getTime()
}

function formatTimeHK(ts) {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Hong_Kong',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date(ts))
}

function buildOnlineHistory(entries) {
  const timezone = 'Asia/Hong_Kong'
  const grouped = new Map()
  const sessions = entries.map(({ daysAgo, hour, minute, type }) => {
    const at = sessionAt(daysAgo, hour, minute)
    const date = new Intl.DateTimeFormat('en-CA', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date(at))
    const item = { at, time: formatTimeHK(at), type }
    if (!grouped.has(date)) grouped.set(date, [])
    grouped.get(date).push(item)
    return item
  })
  sessions.sort((a, b) => b.at - a.at)
  for (const [, daySessions] of grouped) {
    daySessions.sort((a, b) => b.at - a.at)
  }
  const days = []
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const date = new Intl.DateTimeFormat('en-CA', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(d)
    days.push({ date, sessions: grouped.get(date) || [] })
  }
  const today = days[days.length - 1]?.date || dateStr(0)
  const last = sessions[0] || null
  return {
    timezone,
    today,
    days,
    lastActiveAt: last?.at ?? null,
    lastActiveType: last?.type ?? null,
  }
}

function buildGameDays(username, pattern) {
  const days = []
  for (let i = 0; i < pattern.length; i++) {
    const plays = pattern[i]
    if (!plays) continue
    days.push({
      date: dateStr(i),
      users: [
        {
          username,
          totalPlays: plays,
          games: [
            {
              gameId: 'word-whack',
              gameLabel: 'Word Whack',
              plays,
              bestScore: 80 + plays * 5,
              totalScore: plays * 70,
              scores: Array.from({ length: plays }, (_, j) => 65 + j * 8),
            },
          ],
        },
      ],
    })
  }
  return days.sort((a, b) => b.date.localeCompare(a.date))
}

function main() {
  const profiles = readJson(join(langoHomeDir, 'user-profiles.json'))
  const rawCheckIns = readJson(join(langoHomeDir, 'check-ins.json'))
  const checkIns = Object.fromEntries(
    Object.entries(rawCheckIns).map(([key, record]) => [
      key,
      {
        ...record,
        lastCheckInDate: dateStr(0),
        currentStreak: Math.max(Number(record?.currentStreak) || 1, 1),
      },
    ]),
  )
  const customStudents = readJson(join(langoHomeDir, 'student-users.json'))

  const user01Words = [
    { text: 'Singapore', source: 'smartpen', daysAgo: 0, code: 'SG001' },
    { text: 'beautiful', source: 'smartpen', daysAgo: 0, code: 'BW001' },
    { text: 'environment', source: 'smartpen', daysAgo: 1, code: 'EV001' },
    { text: 'practice', source: 'smartpen', daysAgo: 1, code: 'PR001' },
    { text: 'vocabulary', source: 'smartpen', daysAgo: 2, code: 'VC001' },
    { text: 'confident', source: 'smartpen', daysAgo: 3, code: 'CF001' },
    { text: 'breakfast', source: 'game', daysAgo: 4 },
    { text: 'together', source: 'smartpen', daysAgo: 5, code: 'TG001' },
    { text: 'family', source: 'smartpen', daysAgo: 6, code: 'FM001' },
    { text: 'school', source: 'smartpen', daysAgo: 8, code: 'SC001' },
    { text: 'homework', source: 'smartpen', daysAgo: 10, code: 'HW001' },
    { text: 'weather', source: 'game', daysAgo: 12 },
    { text: 'library', source: 'smartpen', daysAgo: 14, code: 'LB001' },
    { text: 'friend', source: 'smartpen', daysAgo: 16, code: 'FR001' },
    { text: 'happy', source: 'smartpen', daysAgo: 18, code: 'HP001' },
    { text: 'teacher', source: 'smartpen', daysAgo: 20, code: 'TC001' },
    { text: 'animal', source: 'game', daysAgo: 22 },
    { text: 'garden', source: 'smartpen', daysAgo: 25, code: 'GD001' },
    { text: 'listen', source: 'smartpen', daysAgo: 28, code: 'LS001' },
    { text: 'write', source: 'smartpen', daysAgo: 30, code: 'WR001' },
  ]

  const demoWords = [
    { text: 'hello', source: 'smartpen', daysAgo: 0, code: 'HL001' },
    { text: 'friend', source: 'smartpen', daysAgo: 1, code: 'FR001' },
    { text: 'school', source: 'game', daysAgo: 2 },
  ]

  const user01Profile = profiles.user01 || {
    childName: 'Chan Ying',
    nickname: '陳盈',
    grade: '1A',
    schoolGrade: 'Form 1, No. 1',
    recentlyMentioned: 'Singapore',
  }
  user01Profile._username = 'user01'

  const demoProfile = {
    childName: 'Demo Learner',
    nickname: 'Demo',
    grade: '1A',
    schoolGrade: 'Form 1',
    _username: 'demo',
  }

  const bundle = {
    mode: 'demo',
    timezone: 'Asia/Hong_Kong',
    accounts: {
      ...Object.fromEntries(
        Object.entries(customStudents).map(([login, password]) => [
          login,
          { password, username: profiles[login] ? login : 'user01' },
        ]),
      ),
      demo: { password: 'demo', username: 'user01' },
      'demo-2': { password: '123456', username: 'demo' },
    },
    profiles: {
      user01: user01Profile,
      demo: demoProfile,
    },
    checkIns: {
      user01: checkIns.user01 || {
        currentStreak: 2,
        totalCheckIns: 3,
        totalStars: 23,
        lastCheckInDate: dateStr(0),
        cyclePosition: 3,
        rewardFlowDate: '',
        claimedMilestones: [],
        collection: [],
        unlockedLocations: [],
      },
      demo: checkIns.demo || {
        currentStreak: 1,
        totalCheckIns: 1,
        totalStars: 5,
        lastCheckInDate: dateStr(0),
        cyclePosition: 1,
        rewardFlowDate: '',
        claimedMilestones: [],
        collection: [],
        unlockedLocations: [],
      },
    },
    vocabulary: {
      user01: buildVocabulary('user01', user01Words),
      demo: buildVocabulary('demo', demoWords),
    },
    vocabSuggestions: {
      user01: buildSuggestions(user01Profile, user01Words),
      demo: buildSuggestions(demoProfile, demoWords),
    },
    smartpenSync: {
      user01: {
        status: 'synced',
        deviceName: 'Lango SmartPen',
        batteryLevel: 78,
        wordsSyncedToday: 2,
        lastWord: 'Singapore',
        lastWordAt: daysAgo(0),
        lastSyncAt: daysAgo(0),
      },
      demo: {
        status: 'stale',
        deviceName: 'Lango SmartPen',
        batteryLevel: 54,
        wordsSyncedToday: 1,
        lastWord: 'hello',
        lastWordAt: daysAgo(0),
        lastSyncAt: daysAgo(1),
      },
    },
    gamePlays: {
      user01: buildGameDays('user01', [2, 1, 0, 3, 1, 2, 1, 0, 2, 1, 3, 0, 1, 2]),
      demo: buildGameDays('demo', [1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]),
    },
    digestPrefs: {
      user01: { enabled: false, email: '', locale: 'en', updatedAt: 0, lastSentAt: 0, lastWeekStart: '', lastDigest: null },
      demo: { enabled: false, email: '', locale: 'en', updatedAt: 0, lastSentAt: 0, lastWeekStart: '', lastDigest: null },
    },
    vocabularyProgress: VOCABULARY_PROGRESS_DEMO,
    onlineHistory: {
      user01: buildOnlineHistory([
        { daysAgo: 0, hour: 18, minute: 25, type: 'game' },
        { daysAgo: 0, hour: 17, minute: 10, type: 'smartpen' },
        { daysAgo: 1, hour: 19, minute: 5, type: 'conversation' },
        { daysAgo: 1, hour: 16, minute: 40, type: 'game' },
        { daysAgo: 2, hour: 17, minute: 30, type: 'smartpen' },
        { daysAgo: 3, hour: 18, minute: 0, type: 'game' },
        { daysAgo: 4, hour: 16, minute: 15, type: 'smartpen' },
        { daysAgo: 6, hour: 17, minute: 45, type: 'game' },
      ]),
      demo: buildOnlineHistory([
        { daysAgo: 0, hour: 17, minute: 20, type: 'smartpen' },
        { daysAgo: 2, hour: 18, minute: 10, type: 'game' },
        { daysAgo: 5, hour: 16, minute: 50, type: 'smartpen' },
      ]),
    },
  }

  const outDir = join(portalRoot, 'functions', '_shared')
  mkdirSync(outDir, { recursive: true })
  const outPath = join(outDir, 'demo-bundle.json')
  writeFileSync(outPath, JSON.stringify(bundle, null, 2) + '\n')
  console.log(`Built demo data → ${outPath}`)
  console.log('  Demo logins: demo/demo (Chan Ying), demo-2/123456')
}

main()
