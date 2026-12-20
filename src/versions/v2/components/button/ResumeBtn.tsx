import { ResumeBtnProps } from "@/versions/v2/types"
import Link from "next/link"

const ResumeBtn = ({classnames} : ResumeBtnProps) => {
  return (
    <Link href="/v2/pdf/EZ_MICHAEL_YUCOR_CV.pdf"
      className={classnames}
      rel="noopener noreferrer" download>
      RESUME / CV
    </Link>
  )
}

export default ResumeBtn