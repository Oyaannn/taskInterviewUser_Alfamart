"use client"

import { FormEvent, useState } from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

type LoginErrors = {
  email?: string
  password?: string
}

export default function Page() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState<LoginErrors>({})
  const [message, setMessage] = useState("")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors: LoginErrors = {}

    if (email && !email.includes("@")) {
      nextErrors.email = "Use a valid email address."
    }

    if (password && password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters."
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setMessage("")
      return
    }

    setMessage(`Signed in as ${email || "anonymous user"}.`)
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-background p-6">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <div className="text-xl font-semibold">Welcome back</div>
          <p className="text-sm text-muted-foreground">
            Sign in to continue to your workspace.
          </p>
        </CardHeader>
        <CardContent>
          <form
            className="flex flex-col gap-4"
            noValidate
            onSubmit={handleSubmit}
          >
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                className="h-9 rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none focus:border-ring focus:ring-3 focus:ring-ring/50"
                placeholder="name@example.com"
                type="text"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              {errors.email ? (
                <p className="text-sm text-destructive">{errors.email}</p>
              ) : null}
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                className="h-9 rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none focus:border-ring focus:ring-3 focus:ring-ring/50"
                placeholder="Enter your password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
              {errors.password ? (
                <p className="text-sm text-destructive">{errors.password}</p>
              ) : null}
            </div>

            <Button type="submit">Sign in</Button>

            {message ? (
              <p className="rounded-md bg-muted p-3 text-sm text-muted-foreground">
                {message}
              </p>
            ) : null}
          </form>
        </CardContent>
      </Card>
    </main>
  )
}
