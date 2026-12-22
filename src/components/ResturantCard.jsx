import { Link } from 'react-router-dom'

export default function RestaurantCard({ restaurant }) {
  return (
    <Link
      to={`/menu/${restaurant.id}`}
      className="mt-3 flex items-center gap-3 rounded-2xl border border-orange-100 bg-white p-3"
    >
      {restaurant.image_url ? (
        <img
          src={restaurant.image_url}
          alt={restaurant.name}
          className="h-20 w-20 flex-none rounded-xl object-cover"
        />
      ) : (
        <div className="h-20 w-20 flex-none rounded-xl bg-orange-100" />
      )}
      <div>
        <h3 className="text-lg font-semibold">{restaurant.name}</h3>
        <p className="text-sm text-stone-600">{restaurant.description}</p>
      </div>
    </Link>
  )
}