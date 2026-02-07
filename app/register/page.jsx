"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import Link from "next/link"

export default function Register() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = (e) => {
  e.preventDefault()
  setError("")

  if (!name || !email || !password) {
    setError("Oops!")
    return
  }

  const user = { name, email, password }
  localStorage.setItem("registeredUser", JSON.stringify(user))

 
  toast.success("🦐 Splash! Account created", {
  description: "You can now dive into the shop 🌊"
})
  
  setTimeout(() => {
    router.push("/login")
  }, 1000)
}




  return (
    <div className="min-h-screen flex items-center justify-center bg-cyan-100">
      <Card className="w-96">
        <CardHeader>
          <CardTitle>🌊 Create Ocean Account</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <Label>Name</Label>
              <Input value={name} onChange={e => setName(e.target.value)} />
            </div>
            <div>
              <Label>Email</Label>
              <Input type="email" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div>
              <Label>Password</Label>
              <Input type="password" value={password} onChange={e => setPassword(e.target.value)} />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}
            
            {/* ✅ SUBMIT BUTTON */}
            <Button
              type="submit"
              className="w-full bg-cyan-600 hover:bg-cyan-700"
            >
              Register
            </Button>
          </form>
        <p className="mt-4 text-sm text-center">
          Already have an account?{" "}
          <Link href="/login" className="text-cyan-700 hover:underline">
            Login
          </Link>
        </p>
      </CardContent>
    </Card>
    </div >
  )
}

