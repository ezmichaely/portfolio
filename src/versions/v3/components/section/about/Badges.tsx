import { Badge } from '@/versions/v3/components/ui/badge'

export const badges = [
  '+ Responsive Design',
  '+ Problem Solver',
  '+ Attention to Details',
  '+ Cross-Browser Compatibility',
  '+ Search Engine Optimization (SEO)',
]

const Badges = () => {
  return (
    <div className="flex w-full flex-row flex-wrap items-start justify-center gap-2">
      {badges.map((label) => (
        <Badge key={label} variant="hud">{label}</Badge>
      ))}
    </div>
  )
}

export default Badges
