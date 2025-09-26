import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const size = {
  width: 32,
  height: 32,
}
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 24,
          background: '#E0FFD1',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#7CFC00',
          borderRadius: '8px'
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#4CAF50"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          <path d="m12 6 0.265 0.535a0.5 0.5 0 0 0 0.47 0.265L13 7l-0.535 0.265A0.5 0.5 0 0 0 12 8l-0.265 -0.535A0.5 0.5 0 0 0 11 7l0.535 -0.265A0.5 0.5 0 0 0 12 6" fill="#FFD700" stroke="#FFD700" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  )
}
