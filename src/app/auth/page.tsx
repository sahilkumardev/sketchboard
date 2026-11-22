import { MaxWidthWrapper } from "@/components/max-width-wrapper"
import { AuthSection } from "@/sections/auth-section"

export default function AuthPage() {
  return (
    <MaxWidthWrapper className="h-screen flex items-center justify-center">
      <AuthSection />
    </MaxWidthWrapper>
  )
}
