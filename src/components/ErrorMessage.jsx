export  function ErrorMessage({ message }) {
  if (!message) return null
  return <p className="mt-3 text-red-700">{message}</p>
}