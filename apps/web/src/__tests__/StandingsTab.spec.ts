import { afterEach, describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import type { DivisionStats } from '@qzr/shared'

import { RouterView } from 'vue-router'

// A signed-in member, so the meet page opens
vi.mock('../composables/useAuth', () => {
  const data = { user: { id: 'u1' } }
  return {
    settledSession: async () => data,
    useAuth: () => ({ session: ref({ data }) }),
  }
})

import router from '../router'

const meet = {
  id: 7,
  name: 'Fall Meet',
  dateFrom: '2026-11-20',
  dateTo: null,
  viewerCode: 'fall',
  divisions: ['1', '2'],
  createdAt: '2026-01-01',
}

const day = { phase: 'live', scheduleVersion: 1, quizzes: [], benches: {}, notOnSchedule: [] }

/** A division's stats with one team in its prelim standings, which has played one quiz */
function statsOf(division: string, team: string): DivisionStats {
  return {
    division,
    state: 'prelim_running',
    phase: 'live',
    results: [],
    prelimStandings: {
      state: 'livePreview',
      teams: [
        {
          name: team,
          rank: 1,
          placementPoints: 20,
          quizzes: 1,
          tied: false,
          decidedBy: null,
          lines: [
            { quiz: `D${division} Q1`, stage: 'prelim', place: 1, score: 100, placementPoints: 20 },
          ],
        },
      ],
    },
  } as DivisionStats
}

const divisionState = (division: string, state = 'prelim_running') => ({
  division,
  state,
  stages: [],
  ready: false,
  missing: [],
  confirmed: {},
})

interface Stub {
  sender?: unknown
  meetDivisions?: typeof meet.divisions
  /** Every division the API's stats list names, the meet's and any only stored quizzes name */
  listed?: string[]
  /** Each division's stats by name, or the status it fails with */
  stats?: Record<string, DivisionStats | number>
  /** Each division's step, as an admin moves it; prelims running for any not named */
  states?: Record<string, string>
}

function stubApi({
  sender = null,
  meetDivisions = meet.divisions,
  listed = meetDivisions,
  stats = { '1': statsOf('1', 'Grace 1'), '2': statsOf('2', 'Maple 1') },
  states = {},
}: Stub = {}) {
  const reply = (status: number, body: unknown) =>
    Promise.resolve({ ok: status < 400, status, statusText: '', json: () => Promise.resolve(body) })
  vi.stubGlobal(
    'fetch',
    vi.fn((url: string, init?: RequestInit) => {
      const path = url.replace(/^https?:\/\/[^/]+/, '').replace(/\?.*$/, '')
      if (path === '/api/meets/fall') {
        const live = { ...meet, divisions: meetDivisions, phase: 'live' }
        return reply(200, { meet: live, officialCodes: [] })
      }
      const moving = /^\/api\/meets\/7\/divisions\/([^/]+)\/state$/.exec(path)?.[1]
      if (moving !== undefined && init?.method === 'POST') {
        const { state } = JSON.parse(String(init.body)) as { state: string }
        states[decodeURIComponent(moving)] = state
        return reply(200, { state, reversed: false })
      }
      if (path === '/api/my-meets') return reply(200, { memberships: [] })
      if (path === '/api/meets/7/results/sender') {
        return sender ? reply(200, sender) : reply(403, { error: 'No' })
      }
      if (path === '/api/meets/7/day') return reply(200, structuredClone(day))
      if (path === '/api/meets/7/schedule/published') return reply(404, { error: 'None' })
      if (path === '/api/meets/7/stats') {
        return reply(200, {
          phase: 'live',
          admin: false,
          divisions: listed.map((division) => ({ division, state: 'prelim_running' })),
        })
      }
      if (path === '/api/meets/7/divisions/state') {
        const asked = new URL(url, 'http://x').searchParams.get('division')
        const read = listed
          .filter((d) => asked === null || d === asked)
          .map((d) => divisionState(d, states[d]))
        return reply(200, { divisionStates: read })
      }
      const division = /^\/api\/meets\/7\/stats\/([^/]+)$/.exec(path)?.[1]
      const answer = division === undefined ? undefined : stats[decodeURIComponent(division)]
      if (typeof answer === 'number') return reply(answer, { error: 'Down' })
      if (answer) return reply(200, structuredClone(answer))
      return reply(404, { error: path })
    }),
  )
}

/** The meet page on its Standings tab, as a signed-in member opens it */
async function open(query = '') {
  await router.push(`/fall/standings${query}`)
  const w = mount(RouterView, { global: { plugins: [router] } })
  await flushPromises()
  return w
}

/** The addresses the page asked, without their host */
const asked = () =>
  vi.mocked(fetch).mock.calls.map(([url]) => String(url).replace(/^https?:\/\/[^/]+/, ''))

const headings = (w: ReturnType<typeof mount>) => w.findAll('.division-title').map((h) => h.text())

afterEach(() => vi.unstubAllGlobals())

describe('the Standings tab with every division picked (#239)', () => {
  it("shows every division's standings in the meet's order, each under its name", async () => {
    stubApi()
    const w = await open()
    expect(headings(w)).toEqual(['Division 1', 'Division 2'])
    expect(w.text()).toMatch(/Grace 1/)
    expect(w.text()).toMatch(/Maple 1/)
  })

  it('shows a division only stored quizzes name, after the meet’s own', async () => {
    stubApi({
      listed: ['1', '2', 'Junior'],
      stats: {
        '1': statsOf('1', 'Grace 1'),
        '2': statsOf('2', 'Maple 1'),
        Junior: statsOf('Junior', 'Cedar 1'),
      },
    })
    const w = await open()
    expect(headings(w)).toEqual(['Division 1', 'Division 2', 'Division Junior'])
    expect(w.text()).toMatch(/Cedar 1/)
  })

  it('keeps showing the others when one division fails', async () => {
    stubApi({ stats: { '1': statsOf('1', 'Grace 1'), '2': 500 } })
    const w = await open()
    expect(w.text()).toMatch(/Grace 1/)
    expect(w.text()).toMatch(/Down/)
  })

  it('opens a row in its own division only, though a team name repeats', async () => {
    stubApi({ stats: { '1': statsOf('1', 'Grace 1'), '2': statsOf('2', 'Grace 1') } })
    const w = await open()
    const names = w.findAll('button.open-name')
    expect(names).toHaveLength(2)
    await names[0]!.trigger('click')
    expect(w.findAll('tr.lines')).toHaveLength(1)
    expect(w.find('tr.lines').text()).toMatch(/D1 Q1/)
  })

  it("gives an admin one set of steps, reading every division's state at once", async () => {
    stubApi({ sender: { admin: true, rooms: [] } })
    const w = await open()
    expect(w.findAll('.division-steps')).toHaveLength(1)
    const reads = asked().filter((url) => url.startsWith('/api/meets/7/divisions/state'))
    expect(reads.length).toBeGreaterThan(0)
    expect(reads.every((url) => url === '/api/meets/7/divisions/state')).toBe(true)
    // Each division still gets its own name over its standings
    expect(headings(w)).toEqual(['Division 1', 'Division 2'])
  })
})

describe('the Standings tab with one division picked', () => {
  it('shows that division alone, reading no other', async () => {
    stubApi()
    const w = await open('?division=2')
    expect(w.text()).toMatch(/Maple 1/)
    expect(w.text()).not.toMatch(/Grace 1/)
    expect(asked().some((url) => url.startsWith('/api/meets/7/stats/1'))).toBe(false)
  })

  it("reads only that division's state for an admin's steps", async () => {
    stubApi({ sender: { admin: true, rooms: [] } })
    await open('?division=2')
    const reads = asked().filter((url) => url.startsWith('/api/meets/7/divisions/state'))
    expect(reads.length).toBeGreaterThan(0)
    expect(reads.every((url) => url === '/api/meets/7/divisions/state?division=2')).toBe(true)
  })

  it('offers to move the meet to review only once every division is done, not just this one', async () => {
    const states = { '1': 'elim_running', '2': 'finals' }
    stubApi({ sender: { admin: true, rooms: [] }, states })
    const w = await open('?division=2')
    await w
      .findAll('button')
      .find((b) => b.text() === 'Confirm Finals')!
      .trigger('click')
    await flushPromises()
    expect(states['2']).toBe('division_done')
    expect(w.text()).not.toMatch(/Every division is finished/)
  })

  it('offers it when the division picked is the last to finish', async () => {
    stubApi({ sender: { admin: true, rooms: [] }, states: { '1': 'division_done', '2': 'finals' } })
    const w = await open('?division=2')
    await w
      .findAll('button')
      .find((b) => b.text() === 'Confirm Finals')!
      .trigger('click')
    await flushPromises()
    expect(w.text()).toMatch(/Every division is finished/)
  })
})

describe('the Standings tab of a meet with one division', () => {
  it('shows that division as before, its steps heading it for an admin', async () => {
    stubApi({ sender: { admin: true, rooms: [] }, meetDivisions: ['1'] })
    const w = await open()
    expect(w.text()).toMatch(/Grace 1/)
    expect(w.findAll('.division-steps')).toHaveLength(1)
    expect(headings(w)).toEqual([])
  })
})
