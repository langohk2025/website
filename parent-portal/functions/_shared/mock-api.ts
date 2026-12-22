import bundle from './demo-bundle.json'

type DemoBundle = typeof bundle

const SESSION_COOKIE = 'lango_parent_session'
const SESSION_MAX_AGE = 365 * 24 * 60 * 60

type Account = { password: string; username: string }

function json(data: unknown, status = 200, extraHeaders?: HeadersInit) {
  const headers = new Headers(extraHeaders)
  headers.set('Content-Type', 'application/json')
  return new Response(JSON.stringify(data), { status, headers })
}

function sessionCookie(username: string) {
  return `${SESSION_COOKIE}=${encodeURIComponent(username)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_MAX_AGE}; Secure`
}

function clearSessionCookie() {
  return `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0; Secure`
}

function parseCookies(request: Request) {
  const out: Record<string, string> = {}
  for (const part of request.headers.get('cookie')?.split(';') ?? []) {
    const idx = part.indexOf('=')
    if (idx === -1) continue
    const key = part.slice(0, idx).trim()
    const value = part.slice(idx + 1).trim()
    if (key) out[key] = decodeURIComponent(value)
  }
  return out
}

function getSessionUsername(request: Request) {
  const username = parseCookies(request)[SESSION_COOKIE]
  if (!username || !bundle.profiles[username as keyof DemoBundle['profiles']]) {
    return null
  }
  return username
}

function todayInTimezone(timezone: string) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date())
}

function buildActivitySummary(username: string) {
  const timezone = bundle.timezone
  const today = todayInTimezone(timezone)
  const vocab = bundle.vocabulary[username as keyof typeof bundle.vocabulary] ?? []
  const todayStart = Date.parse(`${today}T00:00:00`)
  const todayVocab = vocab.filter((item) => item.learnedAt >= todayStart)
  const smartpenWords = todayVocab.filter((item) =>
    ['smartpen', 'bluetooth-pen', 'pen'].includes(item.source),
  ).length
  const gameDays = bundle.gamePlays[username as keyof typeof bundle.gamePlays] ?? []
  const todayGames =
    gameDays.find((day) => day.date === today)?.users.find((u) => u.username === username)
      ?.totalPlays ?? 0
  const checkIn = bundle.checkIns[username as keyof typeof bundle.checkIns]
  const checkedInToday = checkIn?.lastCheckInDate === today

  const smartpenMinutes = smartpenWords
  const gamesMinutes = todayGames * 3
  const uncleTommyMinutes = smartpenWords > 0 ? 8 : todayGames > 0 ? 5 : 0

  return {
    timezone,
    today,
    minutes: {
      total: uncleTommyMinutes + gamesMinutes + smartpenMinutes,
      uncleTommy: uncleTommyMinutes,
      games: gamesMinutes,
      smartpen: smartpenMinutes,
    },
    counts: {
      uncleTommySessions: uncleTommyMinutes > 0 ? 1 : 0,
      gamePlays: todayGames,
      newWords: todayVocab.length,
      smartpenWords,
      checkedInToday,
    },
    lastActiveAt: todayVocab[0]?.learnedAt ?? Date.now(),
    lastActiveType: smartpenWords ? 'smartpen' : todayGames ? 'game' : null,
    estimates: {
      gamePlayMinutes: 3,
      smartpenWordMinutes: 1,
    },
  }
}

function buildCheckInStatus(username: string) {
  const timezone = bundle.timezone
  const today = todayInTimezone(timezone)
  const record = bundle.checkIns[username as keyof typeof bundle.checkIns] ?? {
    currentStreak: 0,
    totalCheckIns: 0,
    totalStars: 0,
    lastCheckInDate: '',
    cyclePosition: 1,
    collection: [],
    unlockedLocations: [],
  }
  const checkedInToday = record.lastCheckInDate === today

  return {
    timezone,
    today,
    currentStreak: checkedInToday ? record.currentStreak : 0,
    totalCheckIns: record.totalCheckIns,
    totalStars: record.totalStars,
    checkedInToday,
    canCheckIn: !checkedInToday,
    todayReward: { id: 'stars', label: '5 Stars', amount: 5, icon: '⭐' },
    cyclePosition: record.cyclePosition,
    slots: [],
    rewards: [],
    taskProgress: { current: checkedInToday ? 1 : 0, target: 1, complete: checkedInToday },
    taskText: 'Finish a game or daily exercise to check-in now!',
    milestones: [],
    claimedMilestones: [],
    nextMilestone: null,
    canClaimMilestone: false,
    collection: record.collection ?? [],
    unlockedLocations: record.unlockedLocations ?? [],
    unlockedGames: [],
  }
}

function buildWeeklyDigest(username: string) {
  const profile = bundle.profiles[username as keyof typeof bundle.profiles]
  const vocab = bundle.vocabulary[username as keyof typeof bundle.vocabulary] ?? []
  const checkIn = bundle.checkIns[username as keyof typeof bundle.checkIns]
  const activity = buildActivitySummary(username)
  const childName = profile?.childName || profile?.nickname || username
  const wordSamples = vocab.slice(0, 5).map((w) => w.content || w.word)

  return {
    weekStart: todayInTimezone(bundle.timezone),
    weekEnd: todayInTimezone(bundle.timezone),
    childName,
    summary: vocab.length
      ? `${childName} learned ${vocab.length} word${vocab.length === 1 ? '' : 's'} recently${wordSamples.length ? `, including ${wordSamples.slice(0, 3).join(', ')}` : ''}.`
      : `${childName} had a quiet week on Lango — a short practice session at home could help.`,
    stats: {
      wordsLearned: vocab.length,
      gamePlays: activity.counts.gamePlays,
      streak: checkIn?.currentStreak ?? 0,
      totalStars: checkIn?.totalStars ?? 0,
      todayMinutes: activity.minutes.total,
    },
    highlights: {
      words: wordSamples,
      games: [{ label: 'Word Whack', plays: activity.counts.gamePlays }],
    },
    generatedAt: Date.now(),
  }
}

function gameSummary(username: string, days: number) {
  const allDays = bundle.gamePlays[username as keyof typeof bundle.gamePlays] ?? []
  const timezone = bundle.timezone
  const endDate = todayInTimezone(timezone)
  const startDate = new Date(endDate)
  startDate.setDate(startDate.getDate() - (days - 1))
  const start = startDate.toISOString().slice(0, 10)

  return {
    timezone,
    startDate: start,
    endDate,
    days: allDays.filter((day) => day.date >= start && day.date <= endDate),
    games: [{ id: 'word-whack', label: 'Word Whack' }],
    users: [username],
  }
}

function findAccount(login: string, password: string): Account | null {
  const account = bundle.accounts[login as keyof typeof bundle.accounts] as Account | undefined
  if (!account || account.password !== password) return null
  return account
}

async function readJsonBody<T = Record<string, unknown>>(request: Request) {
  try {
    return (await request.json()) as T
  } catch {
    return {} as T
  }
}

export async function handleMockApi(request: Request): Promise<Response> {
  const url = new URL(request.url)
  const path = url.pathname
  const method = request.method.toUpperCase()

  if (path === '/api/login' && method === 'POST') {
    const body = await readJsonBody<{ username?: string; password?: string }>(request)
    const login = String(body.username || '').trim()
    const password = String(body.password || '')
    const account = findAccount(login, password)
    if (!account) {
      return json({ error: 'Invalid username or password.' }, 401)
    }
    return json(
      { ok: true, username: account.username, role: 'student' },
      200,
      { 'Set-Cookie': sessionCookie(account.username) },
    )
  }

  if (path === '/api/logout' && method === 'POST') {
    return json({ ok: true }, 200, { 'Set-Cookie': clearSessionCookie() })
  }

  const username = getSessionUsername(request)

  if (path === '/api/me' && method === 'GET') {
    if (!username) return json({ error: 'Not authenticated.' }, 401)
    return json({ username, role: 'student' })
  }

  if (!username) {
    return json({ error: 'Login required.' }, 401)
  }

  if (path === '/api/me/profile' && method === 'GET') {
    const profile = bundle.profiles[username as keyof typeof bundle.profiles] ?? {}
    const { _username, ...rest } = profile as Record<string, unknown>
    return json({ username, profile: rest })
  }

  if (path === '/api/parent/activity-summary' && method === 'GET') {
    return json(buildActivitySummary(username))
  }

  if (path === '/api/parent/online-history' && method === 'GET') {
    const history =
      bundle.onlineHistory?.[username as keyof typeof bundle.onlineHistory] ?? {
        timezone: bundle.timezone,
        today: todayInTimezone(bundle.timezone),
        days: [],
        lastActiveAt: null,
        lastActiveType: null,
      }
    return json(history)
  }

  if (path === '/api/parent/smartpen-sync' && method === 'GET') {
    const sync = bundle.smartpenSync[username as keyof typeof bundle.smartpenSync]
    return json({
      timezone: bundle.timezone,
      status: sync?.status ?? 'never',
      lastEvent: null,
      lastSyncAt: sync?.lastSyncAt ?? null,
      lastConnectedAt: sync?.lastSyncAt ?? null,
      lastWord: sync?.lastWord ?? null,
      lastWordAt: sync?.lastWordAt ?? null,
      wordsSyncedToday: sync?.wordsSyncedToday ?? 0,
      deviceName: sync?.deviceName ?? null,
      batteryLevel: sync?.batteryLevel ?? null,
      error: null,
    })
  }

  if (path === '/api/parent/weekly-digest' && method === 'GET') {
    const prefs =
      bundle.digestPrefs[username as keyof typeof bundle.digestPrefs] ?? {
        enabled: false,
        email: '',
        locale: 'en',
        updatedAt: 0,
        lastSentAt: 0,
        lastWeekStart: '',
        lastDigest: null,
      }
    const digest = buildWeeklyDigest(username)
    return json({ prefs, digest })
  }

  if (path === '/api/parent/weekly-digest' && method === 'PUT') {
    const body = await readJsonBody<{ enabled?: boolean; locale?: string; email?: string }>(
      request,
    )
    const enabled = Boolean(body.enabled)
    const digest = enabled ? buildWeeklyDigest(username) : null
    const prefs = {
      enabled,
      email: String(body.email || '').trim(),
      locale: String(body.locale || 'en').trim() || 'en',
      updatedAt: Date.now(),
      lastSentAt: 0,
      lastWeekStart: digest?.weekStart ?? '',
      lastDigest: digest,
    }
    return json({ ok: true, prefs, digest })
  }

  if (path === '/api/check-in' && method === 'GET') {
    return json(buildCheckInStatus(username))
  }

  if (path.startsWith('/api/game-plays/daily-summary') && method === 'GET') {
    const days = Math.min(Math.max(Number(url.searchParams.get('days')) || 14, 1), 90)
    return json(gameSummary(username, days))
  }

  if (path.startsWith('/api/learned-vocabulary') && method === 'GET') {
    const limit = Math.min(Math.max(Number(url.searchParams.get('limit')) || 50, 1), 200)
    const all = bundle.vocabulary[username as keyof typeof bundle.vocabulary] ?? []
    const items = all.slice(0, limit)
    return json({ items, total: all.length, limit, offset: 0 })
  }

  if (path === '/api/parent/vocabulary-stats' && method === 'GET') {
    const all = bundle.vocabulary[username as keyof typeof bundle.vocabulary] ?? []
    const today = todayInTimezone(bundle.timezone)
    const todayStart = Date.parse(`${today}T00:00:00`)
    const weekStart = Date.now() - 7 * 86400000
    return json({
      total: all.length,
      thisWeek: all.filter((item) => item.learnedAt >= weekStart).length,
      today: all.filter((item) => item.learnedAt >= todayStart).length,
      smartpen: all.filter((item) => item.source === 'smartpen').length,
      game: all.filter((item) => item.source === 'game').length,
    })
  }

  if (path === '/api/parent/vocabulary-progress' && method === 'GET') {
    const progress =
      bundle.vocabularyProgress?.[username as keyof typeof bundle.vocabularyProgress] ?? {
        learning: [],
        learnt: [],
      }
    return json(progress)
  }

  if (path === '/api/parent/vocab-suggestions' && method === 'POST') {
    const suggestions =
      bundle.vocabSuggestions[username as keyof typeof bundle.vocabSuggestions]
    if (!suggestions) {
      return json({
        ok: true,
        generated: false,
        words: [],
        suggestions: {
          summary: 'No smartpen words synced yet.',
          generalTips: ['Connect the smartpen in the mobile app first.'],
          wordSuggestions: [],
        },
      })
    }
    return json(suggestions)
  }

  return json({ error: `Demo API route not found: ${method} ${path}` }, 404)
}
