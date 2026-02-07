"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import Link from "next/link";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");


  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) router.push("/shop");
  }, [router]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    const storedUserRaw = localStorage.getItem("registeredUser");
const storedUser = storedUserRaw ? JSON.parse(storedUserRaw) : null;


    if (
      storedUser &&
      storedUser.email === email &&
      storedUser.password === password
    ) {
      localStorage.setItem("user", email);
      router.push("/shop");
    } else {
      setError("Oops!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cyan-100">
      <Card className="w-[350px]">
        <CardHeader>
          <CardTitle>🌊 Ocean Shop Login</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label>Email</Label>
              <Input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <Label>Password</Label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <Button className="w-full bg-cyan-600 hover:bg-cyan-700">
              Dive In
            </Button>
          </form>

          <p className="mt-4 text-sm text-center">
            Don't have an account?{" "}
            <Link href="/register" className="text-cyan-700 hover:underline">
              Register
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
