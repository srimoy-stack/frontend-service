// /pages/_app.tsx (REPLACE YOUR EXISTING FILE)
import type { AppProps } from "next/app"
import { useRouter } from "next/router"
import "../globals.css"
import { LayoutShell } from "../components/layout-shell"
import { PUBLIC_ROUTES } from "../config/routes"

export default function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter()
  const pathname = router.pathname

  // No layout for public pages
  if (PUBLIC_ROUTES.includes(pathname)) {
    return <Component {...pageProps} />
  }

  // Admin layout
  if (pathname.startsWith('/admin')) {
    return (
      <LayoutShell role="admin">
        <Component {...pageProps} />
      </LayoutShell>
    )
  }

  // Parent layout
  if (pathname.startsWith('/parent')) {
    return (
      <LayoutShell role="parent">
        <Component {...pageProps} />
      </LayoutShell>
    )
  }

  // Default: no layout
  return <Component {...pageProps} />
}