import { AuthSection } from "@/components/auth-section"
import { MaxWidthWrapper } from "@/components/max-width-wrapper"

export default function AuthPage() {
  return (
    <MaxWidthWrapper className="h-screen flex items-center justify-center">
      <AuthSection />
    </MaxWidthWrapper>
  )
}
