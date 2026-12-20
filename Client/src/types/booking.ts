export type ApiError = {
  timestamp: string
  status: number
  error: string
  message: string
  path: string
  fieldErrors: { field: string; message: string }[]
}

export type HoldRequest = {
  trainRunId: number
  berthId: number
  ownerId: number
  fromIdx: number
  toIdx: number
}

export type HoldResponse = {
  holdToken: string
  segmentMask: number
  expiresAt: string
}

export type BookingRequest = {
  trainRunId: number
  berthId: number
  ownerId: number
  holdToken: string
  segmentMask: number
  fromIdx: number
  toIdx: number
}

export type BookingResponse = {
  id: number
  trainRunId: number
  berthId: number
  ownerId: number
  segmentMask: number
  status: string
}
