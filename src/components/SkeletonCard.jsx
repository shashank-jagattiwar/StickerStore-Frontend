/* Shown while products are loading from the backend */
import React from 'react'
const shim = {
  background: 'linear-gradient(90deg, var(--g200) 0%, var(--g100) 50%, var(--g200) 100%)',
  backgroundSize: '200% 100%',
  animation: 'shimmer 1.5s infinite',
  borderRadius: 6,
}

export default function SkeletonCard() {
  return (
    <div style={S.card}>
      <div style={S.img} />
      <div style={S.body}>
        <div style={{ ...shim, height: 20, width: '65%' }} />
        <div style={{ ...shim, height: 13, width: '90%' }} />
        <div style={{ ...shim, height: 13, width: '75%' }} />
        <div style={{ ...shim, height: 8,  width: '100%', marginTop: 4 }} />
        <div style={S.foot}>
          <div style={{ ...shim, height: 26, width: 55 }} />
          <div style={{ ...shim, height: 34, width: 80, borderRadius: 99 }} />
        </div>
      </div>
    </div>
  )
}

const S = {
  card: {
    background: 'var(--white)',
    border: '2px solid var(--g200)',
    borderRadius: 'var(--r-lg)',
    overflow: 'hidden',
  },
  img: { height: 178, ...shim, borderRadius: 0 },
  body: { padding: '14px 16px 16px', display: 'flex', flexDirection: 'column', gap: 9 },
  foot: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
}
