export default function CartItem({ item, onRemove }) {
  return (
    <div className="flex items-center justify-between border-b border-orange-100 py-3">
      <div>
        <p className="font-semibold">{item.name}</p>
        <p className="text-sm text-stone-600">Qty: {item.qty}</p>
      </div>
      <div className="text-right">
        <p className="font-semibold">${(item.price * item.qty).toFixed(2)}</p>
        <button onClick={() => onRemove(item.id)} className="text-sm text-red-700">
          Ka saar
        </button>
      </div>
    </div>
  )
}