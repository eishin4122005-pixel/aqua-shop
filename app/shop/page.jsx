"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const products = [
  { id: 1, name: "Pearl Necklace", price: 120, emoji: "📿" },
  { id: 2, name: "Coral Bracelet", price: 80, emoji: "🪸" },
  { id: 3, name: "Sea Shell Lamp", price: 150, emoji: "🐚" },
  { id: 4, name: "Singing Pearls", price: 200, emoji: "🦪" },
]

export default function ShopPage() {
  const router = useRouter()

  useEffect(() => {
    const user = localStorage.getItem("user")
    if (!user) {
      router.push("/login")
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/login")
  }

  const handleAddToCart = (product) => {
    const existingCart = JSON.parse(localStorage.getItem("cart")) || []

    const itemIndex = existingCart.findIndex(item => item.id === product.id)

    if (itemIndex > -1) {
      existingCart[itemIndex].quantity += 1
    } else {
      existingCart.push({ ...product, quantity: 1 })
    }

    localStorage.setItem("cart", JSON.stringify(existingCart))
    alert(`${product.name} added to cart!`)
  }

  return (
    <div className="min-h-screen bg-cyan-100 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold">🌊 Ocean Shop</h1>
        <Button variant="outline" onClick={handleLogout}>
          Logout
        </Button>
        <Button
          className="bg-gradient-to-r from-cyan-500 to-teal-500 text-white shadow-md hover:from-cyan-600 hover:to-teal-600"
          onClick={() => router.push("/cart")}
        >
          🐚 Cart
        </Button>
      </div>

      {/* Products */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {products.map(product => (
          <Card key={product.id}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{product.name}</span>
                <span className="text-2xl">{product.emoji}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg font-semibold">${product.price}</p>
              <Button
                className="w-full bg-cyan-600 hover:bg-cyan-700"
                onClick={() => handleAddToCart(product)}
              >
                Add to Cart
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}