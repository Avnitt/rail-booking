import { useEffect, useState, type FormEvent } from 'react'
import { apiRequest, ApiRequestError } from './api/client'
import type { BookingRequest, BookingResponse, HoldRequest, HoldResponse } from './types/booking'
import './App.css'

type Result = { status: number; data: unknown }
const showError = (error: unknown): Result => error instanceof ApiRequestError
  ? { status: error.status, data: error.payload }
  : { status: 0, data: { message: error instanceof Error ? error.message : 'Request failed' } }

function App() {
  const [health, setHealth] = useState('Checking…')
  const [holdForm, setHoldForm] = useState<HoldRequest>({ trainRunId: 1, berthId: 1, ownerId: 1, fromIdx: 0, toIdx: 2 })
  const [hold, setHold] = useState<HoldResponse>()
  const [booking, setBooking] = useState<BookingResponse>()
  const [bookingId, setBookingId] = useState('')
  const [idempotencyKey, setIdempotencyKey] = useState<string>(() => crypto.randomUUID())
  const [holdResult, setHoldResult] = useState<Result>()
  const [bookingResult, setBookingResult] = useState<Result>()
  const [lookupResult, setLookupResult] = useState<Result>()

  useEffect(() => {
    const controller = new AbortController()
    fetch('/actuator/health', { signal: controller.signal })
      .then(async (response) => {
        const body = await response.json() as { status?: string }
        setHealth(`${response.status} ${body.status ?? response.statusText}`)
      })
      .catch((error: unknown) => {
        if (!(error instanceof Error && error.name === 'AbortError')) setHealth('Unavailable')
      })
    return () => controller.abort()
  }, [])

  async function createHold(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      const response = await apiRequest<HoldResponse>('/api/v1/holds', { method: 'POST', body: holdForm })
      setHold(response.data)
      setHoldResult({ status: response.status, data: response.data })
    } catch (error) { setHoldResult(showError(error)) }
  }

  async function confirmBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!hold) return
    const request: BookingRequest = { ...holdForm, holdToken: hold.holdToken, segmentMask: hold.segmentMask }
    try {
      const response = await apiRequest<BookingResponse>('/api/v1/bookings', { method: 'POST', body: request, idempotencyKey })
      setBooking(response.data)
      setBookingId(String(response.data.id))
      setBookingResult({ status: response.status, data: response.data })
    } catch (error) { setBookingResult(showError(error)) }
  }

  async function lookup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      const response = await apiRequest<BookingResponse>(`/api/v1/bookings/${encodeURIComponent(bookingId)}`)
      setLookupResult({ status: response.status, data: response.data })
    } catch (error) { setLookupResult(showError(error)) }
  }

  return <main className="status-shell">
    <p className="eyebrow">Rail Booking · Phase 1</p>
    <h1>Booking smoke test</h1>
    <p role="status">Backend health: {health}</p>
    <section><h2>Hold segments</h2>
      <form onSubmit={createHold}>
        <label>Train run ID<input type="number" min="1" value={holdForm.trainRunId} onChange={e => setHoldForm({ ...holdForm, trainRunId: Number(e.target.value) })}/></label>
        <label>Berth ID<input type="number" min="1" value={holdForm.berthId} onChange={e => setHoldForm({ ...holdForm, berthId: Number(e.target.value) })}/></label>
        <label>Owner ID<input type="number" min="1" value={holdForm.ownerId} onChange={e => setHoldForm({ ...holdForm, ownerId: Number(e.target.value) })}/></label>
        <label>From segment<input type="number" min="0" max="30" value={holdForm.fromIdx} onChange={e => setHoldForm({ ...holdForm, fromIdx: Number(e.target.value) })}/></label>
        <label>To segment<input type="number" min="1" max="31" value={holdForm.toIdx} onChange={e => setHoldForm({ ...holdForm, toIdx: Number(e.target.value) })}/></label>
        <button type="submit">Create hold</button>
      </form>
      {hold && <p>Hold token <code>{hold.holdToken}</code> · mask {hold.segmentMask} · expires {hold.expiresAt}</p>}
      {holdResult && <ResultView result={holdResult}/>}</section>
    <section><h2>Confirm booking</h2><form onSubmit={confirmBooking}>
      <label>Idempotency key<input value={idempotencyKey} onChange={e => setIdempotencyKey(e.target.value)}/></label>
      <button type="submit" disabled={!hold}>Confirm booking</button>
    </form>{bookingResult && <ResultView result={bookingResult}/>}</section>
    <section><h2>Find booking</h2><form onSubmit={lookup}>
      <label>Booking ID<input value={bookingId} onChange={e => setBookingId(e.target.value)} required/></label><button type="submit">Look up</button>
    </form>{lookupResult && <ResultView result={lookupResult}/>}</section>
    {booking && <p>Confirmed booking #{booking.id} ({booking.status})</p>}
  </main>
}

function ResultView({ result }: { result: Result }) {
  return <pre aria-live="polite">HTTP {result.status}{'\n'}{JSON.stringify(result.data, null, 2)}</pre>
}

export default App
