export function EmptyProducts() {
  return (
    <div
      style={{
        border: '1px dashed #d1d5db',
        borderRadius: 16,
        padding: 32,
        textAlign: 'center',
        color: '#6b7280',
        background: '#f9fafb',
      }}
    >
      <h3 style={{ margin: '0 0 8px', color: '#111827' }}>No products found</h3>
      <p>Try adjusting your filters or check back later.</p>
    </div>
  )
}
