import { Alert, Button, Form, Input, Label, TextField } from "@heroui/react"
import { useState } from "react"

import { api, errorMessage } from "@/lib/api"

/** Form đăng nhập dùng chung cho cổng thông tin và trang quản trị (khác địa chỉ API, khác phiên) */
export function LoginForm({ path, onSuccess }: { path: "/login" | "/admin/login"; onSuccess: () => void | Promise<void> }) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function submit() {
    setPending(true)
    setError(null)
    try {
      await api("POST", path, { username, password })
      await onSuccess()
    } catch (cause) {
      setPassword("")
      setError(errorMessage(cause))
    } finally {
      setPending(false)
    }
  }

  return (
    <Form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        void submit()
      }}
    >
      <TextField variant="secondary" name="username" value={username} onChange={setUsername} isRequired autoComplete="username">
        <Label>Tên đăng nhập</Label>
        <Input autoCapitalize="none" spellCheck={false} />
      </TextField>
      <TextField variant="secondary" name="password" type="password" value={password} onChange={setPassword} isRequired autoComplete="current-password">
        <Label>Mật khẩu</Label>
        <Input />
      </TextField>
      {error && (
        <Alert status="danger" role="alert">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>{error}</Alert.Title>
          </Alert.Content>
        </Alert>
      )}
      <Button type="submit" fullWidth isPending={pending}>
        Đăng nhập
      </Button>
    </Form>
  )
}
