import { ResumeBtnProps } from "@/versions/v3/types"
import Link from "next/link"

const ResumeBtn = ({classnames} : ResumeBtnProps) => {
  return (
    <Link href="/v3/pdf/EZ_MICHAEL_YUCOR_CV.pdf"
      className={classnames}
      rel="noopener noreferrer" download>
      RESUME / CV
    </Link>
  )
}

export default ResumeBtn