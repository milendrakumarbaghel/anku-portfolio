import { techLabels } from '@/data/technologies'
import { cn } from '@/utils/cn'
import { TechIcon } from './TechIcon'

// Keep artwork and type on the same face, independent of WebGL resolution and bloom.
export function TechTile({ name, label = techLabels[name], className, ...props }) {
  return (
    <span className={cn('tech-tile', className)} data-tech={name} {...props}>
      <TechIcon name={name} size={32} />
      <span>{label}</span>
    </span>
  )
}
