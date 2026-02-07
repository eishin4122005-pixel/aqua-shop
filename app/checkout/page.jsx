"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function CheckoutPage() {
  const router = useRouter()
  const [cart, setCart] = useState([])
  const [total, setTotal] = useState(0)
  const [form, setForm] = useState({
    name: "",
    address: "",
    email: "",
    payment: ""
  })

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || []
    setCart(savedCart)
  }, [])

  useEffect(() => {
    const sum = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
    setTotal(sum)
  }, [cart])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleCheckout = () => {
    if (!form.name || !form.address || !form.email || !form.payment) {
      alert("Please fill in all fields")
      return
    }

   
    alert(`Order placed successfully! Total: $${total}`)

    localStorage.removeItem("cart")
    setCart([])

    setTimeout(() => {
      router.push("/shop")
    }, 300)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-100 via-blue-100 to-cyan-200 p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <h1 className="text-4xl font-bold text-cyan-900">🌊 Checkout</h1>

        {/* Cart Summary */}
        <Card className="bg-white/70 backdrop-blur-md border border-cyan-200 shadow-lg">
          <CardHeader>
            <CardTitle className="text-cyan-900">Your Order</CardTitle>
          </CardHeader>
          <CardContent>
            {cart.length === 0 ? (
              <p className="text-cyan-700">Your cart is empty</p>
            ) : (
              <ul className="space-y-2">
                {cart.map(item => (
                  <li key={item.id} className="flex justify-between">
                    <span>{item.emoji} {item.name} × {item.quantity}</span>
                    <span>${item.price * item.quantity}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-4 flex justify-between font-bold text-teal-700">
              <span>Total:</span>
              <span>${total}</span>
            </div>
          </CardContent>
        </Card>

        {/* Checkout Form */}
        <Card className="bg-white/70 backdrop-blur-md border border-cyan-200 shadow-lg">
          <CardHeader>
            <CardTitle className="text-cyan-900">Shipping & Payment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
            />
            <Input
              name="address"
              placeholder="Shipping Address"
              value={form.address}
              onChange={handleChange}
            />
            <Input
              name="email"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
            />
            <select
              name="payment"
              value={form.payment}
              onChange={handleChange}
              className="w-full border rounded p-2"
            >
              <option value="">Select Payment Method</option>
              <option value="card">Credit Card</option>
              <option value="Kpay">KBZ Pay</option>
              <option value="Cash">Cash</option>
            </select>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex gap-4">
          <Button
            variant="outline"
            className="border-cyan-500 text-cyan-700 hover:bg-cyan-100"
            onClick={() => router.push("/cart")}
          >
            Back to Cart
          </Button>
          <Button
            className="flex-1 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white text-lg shadow-lg"
            onClick={handleCheckout}
          >
            🌊 Place Order
          </Button>
        </div>
      </div>
    </div>
  )
}