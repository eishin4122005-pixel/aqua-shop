"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function CartPage() {
  const router = useRouter()
  const [cart, setCart] = useState([])   
  const [total, setTotal] = useState(0) 


  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || []
    setCart(savedCart)
  }, [])

  useEffect(() => {
    const sum = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
    setTotal(sum)
  }, [cart])

  const increaseQuantity = (id) => {
  const updatedCart = cart.map(item =>
    item.id === id ? { ...item, quantity: item.quantity + 1 } : item
  )
  setCart(updatedCart)
  localStorage.setItem("cart", JSON.stringify(updatedCart))
}

  const removeItem = (id) => {
    const updatedCart = cart.filter(item => item.id !== id)
    setCart(updatedCart)
    localStorage.setItem("cart", JSON.stringify(updatedCart))
  }

  const clearCart = () => {
    setCart([])
    localStorage.removeItem("cart")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-100 via-blue-100 to-cyan-200 p-6">
      <div className="max-w-4xl mx-auto space-y-8">

        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-4xl font-bold text-cyan-900">🐚 Ocean Cart</h1>
          <Button
            variant="outline"
            className="border-cyan-500 text-cyan-700 hover:bg-cyan-100"
            onClick={() => router.push("/shop")}
          >
            🌊 Back to Shop
          </Button>
        </div>

        {/* Cart Items */}
        {cart.length === 0 ? (
          <p className="text-lg text-cyan-700">Your cart is empty</p>
        ) : (
          cart.map(item => (
            <Card
              key={item.id}
              className="bg-white/70 backdrop-blur-md border border-cyan-200 shadow-lg"
            >
              <CardHeader>
                <CardTitle className="flex justify-between items-center text-cyan-900">
                  <span className="flex items-center gap-2 text-xl">
                    <span className="text-2xl">{item.emoji}</span>
                    {item.name}
                  </span>
                  <span className="text-lg font-semibold text-teal-700">
                    ${item.price} × {item.quantity}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex justify-between items-center">
                <p className="text-cyan-700">
                  Subtotal: ${item.price * item.quantity}
                </p>
                <Button
                  variant="destructive"
                  className="bg-red-400 hover:bg-red-500"
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </Button>
              </CardContent>
            </Card>
          ))
        )}

        {/* Total */}
        <div className="flex justify-between items-center bg-white/60 backdrop-blur-md p-6 rounded-xl border border-cyan-200 shadow-md">
          <span className="text-2xl font-bold text-cyan-900">🌊 Total</span>
          <span className="text-3xl font-bold text-teal-700">${total}</span>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            variant="outline"
            className="border-cyan-500 text-cyan-700 hover:bg-cyan-100"
            onClick={clearCart}
          >
            Clear Cart
          </Button>
          <Button className="flex-1 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white text-lg shadow-lg">
            🌊 Checkout
          </Button>
        </div>
      </div>
    </div>
  )
}