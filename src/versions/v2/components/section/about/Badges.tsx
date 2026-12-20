import { Badge } from '@/versions/v2/components/ui/badge'

export const badgeLabels = [
  '+ Responsive Design',
  '+ Creative Design',
  '+ Problem Solver',
  '+ Attention to Details',
  '+ Cross-Browser Compatibility',
  '+ Search Engine Optimization (SEO)',
]

export const badgeClass =
  'select-none border-sun/30 bg-moon px-4 py-2 text-xs font-medium tracking-wider text-sun sm:text-sm'

const Badges = () => {
  return (
    <div className='flex w-full flex-row flex-wrap items-start justify-center gap-2'>
      {badgeLabels.map((label) => (
        <Badge key={label} variant="outline" className={badgeClass}>
          {label}
        </Badge>
      ))}
    </div>
  )
}

export default Badges
