export function LoadingProducts() {
  return (
    <div style={{ display: 'grid', gap: 20, gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }}>
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          style={{
            border: '1px solid #e5e7eb',
            borderRadius: 16,
            overflow: 'hidden',
            background: '#fff',
            minHeight: 320,
          }}
        >
          <div style={{ height: 220, background: '#f3f4f6' }} />
          <div style={{ padding: 16, display: 'grid', gap: 8 }}>
            <div style={{ height: 16, background: '#e5e7eb', borderRadius: 999 }} />
            <div style={{ height: 16, width: '70%', background: '#e5e7eb', borderRadius: 999 }} />
            <div style={{ height: 16, width: '40%', background: '#e5e7eb', borderRadius: 999 }} />
          </div>
        </div>
      ))}
    </div>
  )
}
