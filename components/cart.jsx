"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import CartPage from "@/app/cart/page"
export default function CartBadge() {
  const router = useRouter()
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || []
    const count = savedCart.reduce((acc, item) => acc + item.quantity, 0)
    setCartCount(count)

    const handleStorageChange = () => {
      const updatedCart = JSON.parse(localStorage.getItem("cart")) || []
      const updatedCount = updatedCart.reduce((acc, item) => acc + item.quantity, 0)
      setCartCount(updatedCount)
    }

    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  return (
    <div className="relative inline-block">
      <Button
        className="bg-gradient-to-r from-cyan-500 to-teal-500 text-white shadow-md hover:from-cyan-600 hover:to-teal-600"
        onClick={() => router.push("/cart")}
      >
        🐚 Cart
      </Button>
      {cartCount > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full px-2 py-0.5">
          {cartCount}
        </span>
      )}
    </div>
  )
}