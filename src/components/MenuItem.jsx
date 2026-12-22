export  function MenuItem({ item, onAdd }) {
  return (
    <div className="mt-3 flex items-center gap-3 rounded-2xl border border-orange-100 bg-white p-3">
      {item.image_url ? (
        <img
          src={item.image_url}
          alt={item.name}
          className="h-16 w-16 flex-none rounded-xl object-cover"
        />
      ) : (
        <div className="h-16 w-16 flex-none rounded-xl bg-orange-100" />
      )}
      <div className="flex-1">
        <p className="font-semibold">{item.name}</p>
        <p className="text-sm text-stone-600">${Number(item.price).toFixed(2)}</p>
      </div>
      <button
        onClick={() => onAdd(item)}
        className="h-11 rounded-xl border border-orange-700 px-4 text-sm font-semibold text-orange-700"
      >
        Ku dar
      </button>
    </div>
  )
}