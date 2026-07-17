interface ToastProps {
  message: string
  type: 'error' | 'success'
  onClose: () => void
}

export default function Toast({ message, type, onClose }: ToastProps) {
  return (
    <div className={`fixed top-4 right-4 z-50 px-4 py-3 rounded shadow-lg text-white ${
      type === 'error' ? 'bg-red-600' : 'bg-green-600'
    }`}>
      <span>{message}</span>
      <button onClick={onClose} className="ml-4 font-bold">&times;</button>
    </div>
  )
}
