interface FormMessageProps {
  message: string
  type: 'error' | 'success'
}

export function FormMessage({ message, type }: FormMessageProps) {
  const styles = {
    error: 'bg-red-50 text-red-800 border-red-200',
    success: 'bg-green-50 text-green-800 border-green-200',
  }

  return (
    <div className={`px-4 py-3 rounded-lg border ${styles[type]}`}>
      <p className="text-sm">{message}</p>
    </div>
  )
}
