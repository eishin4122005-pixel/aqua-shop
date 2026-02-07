
import "./globals.css"
import { Nunito } from "next/font/google"
import { Toaster } from "sonner"
const nunito = Nunito({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"]
})

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={nunito.className}>
      <body>{children}</body>
    </html>
  )
}
