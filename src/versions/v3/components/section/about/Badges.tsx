import { Badge } from '@/versions/v3/components/ui/badge'

export const badgeLabels = [
  '+ Responsive Design',
  '+ Creative Design',
  '+ Problem Solver',
  '+ Attention to Details',
  '+ Cross-Browser Compatibility',
  '+ Search Engine Optimization (SEO)',
]

export const badgeClass =
  'select-none bg-moon px-4 py-2 text-sm font-medium tracking-wider text-sun hover:bg-moon/90'

const Badges = () => {
  return (
    <div className='flex w-full flex-row flex-wrap items-start justify-center gap-1'>
      {badgeLabels.map((label) => (
        <Badge key={label} variant="outline" className={badgeClass}>
          {label}
        </Badge>
      ))}
    </div>
  )
}

export default Badges
