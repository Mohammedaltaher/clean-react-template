import { AlertCircle } from 'lucide-react'
import { Button } from './ui/Button'

interface ErrorProps {
  message?: string
  onRetry?: () => void
}

export const Error = ({ message = 'Something went wrong', onRetry }: ErrorProps) => {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4">
      <AlertCircle className="h-12 w-12 text-destructive" />
      <h2 className="text-2xl font-semibold">Error</h2>
      <p className="text-muted-foreground">{message}</p>
      {onRetry && (
        <Button onClick={onRetry} variant="outline">
          Try Again
        </Button>
      )}
    </div>
  )
}
