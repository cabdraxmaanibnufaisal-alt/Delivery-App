const labels = {
  pending: 'Pending',
  on_the_way: 'Waa socdaa',
  delivered: 'La keenay',
}

const colors = {
  pending: 'bg-amber-100 text-amber-900',
  on_the_way: 'bg-sky-100 text-sky-900',
  delivered: 'bg-green-100 text-green-900',
}

export default function StatusBadge({ status }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${colors[status] || ''}`}>
      {labels[status] || status}
    </span>
  )
}