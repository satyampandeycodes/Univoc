export function formatDemoPrice(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`
}

export function generateDemoOrderId() {
  const num = Math.floor(100000 + Math.random() * 900000)
  return `UVP-DEMO-${num}`
}
