import { cn } from '@/utils/cn'

// The surrounding link, name or loading status supplies the accessible label.
export function PortraitMark({ className = 'size-10' }) {
  return (
    <img
      src="/icons/ankita.png?v=face"
      width="192"
      height="192"
      alt=""
      className={cn('portrait-mark shrink-0 rounded-full', className)}
    />
  )
}
