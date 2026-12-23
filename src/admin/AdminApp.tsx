import { ArrowRightFromSquare, CloudSlash, Key } from "@gravity-ui/icons"
import { Button, Card, Modal, Spinner, Tabs, toast } from "@heroui/react"
import { useCallback, useEffect, useMemo, useState } from "react"

import { MIN_PASSWORD, type AdminData } from "@shared/model"

import { LoginForm } from "@/components/LoginForm"
import { Notice } from "@/components/Notice"
import { api, ApiError, errorMessage } from "@/lib/api"

import { AdminContext, type Admin } from "./admin"
import { AppsSection } from "./AppsSection"
import { CategoriesSection } from "./CategoriesSection"
import { DocumentsSection } from "./DocumentsSection"
import { FormModal, TextInput } from "./fields"
import { PeopleSection } from "./PeopleSection"
import { PostsSection } from "./PostsSection"

const SECTIONS = [
  { id: "apps", label: "Apps", Section: AppsSection },
  { id: "documents", label: "Tài liệu", Section: DocumentsSection },
  { id: "posts", label: "Tin tức & thông báo", Section: PostsSection },
  { id: "categories", label: "Danh mục", Section: CategoriesSection },
  { id: "people", label: "Người dùng & nhóm", Section: PeopleSection },
]

export function AdminApp() {
  const [data, setData] = useState<AdminData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [signedOut, setSignedOut] = useState(false)
  const [changingPassword, setChangingPassword] = useState(false)

  /** Mọi lệnh gọi API quản trị: hết phiên thì mở lại form đăng nhập, dữ liệu đang nhập vẫn còn */
  const call = useCallback<Admin["call"]>(async (method, path, body) => {
    try {
      return await api(method, `/admin${path}`, body)
    } catch (cause) {
      if (cause instanceof ApiError && cause.status === 401) setSignedOut(true)
      throw cause
    }
  }, [])

  const reload = useCallback(async () => {
    setError(null)
    try {
      setData((await call("GET", "/data")) as AdminData)
      setSignedOut(false)
    } catch (cause) {
      setError(errorMessage(cause))
      throw cause
    }
  }, [call])

  const retry = useCallback(() => void reload().catch(() => {}), [reload])

  const refresh = useCallback<Admin["refresh"]>(
    async (message) => {
      try {
        await reload()
        toast.success(message)
      } catch {
        toast.warning(`${message}, nhưng danh sách chưa cập nhật được. Hãy tải lại trang.`)
      }
    },
    [reload]
  )

  useEffect(retry, [retry])

  const admin = useMemo(() => data && { data, call, refresh }, [data, call, refresh])

  if (!admin) {
    return (
      <main className="grid min-h-dvh place-items-center p-5">
        {signedOut ? (
          <Card className="w-full max-w-sm">
            <Card.Header>
              <Card.Title render={(props) => <h1 {...props} />} className="text-xl font-semibold">
                Quản trị
              </Card.Title>
            </Card.Header>
            <Card.Content>
              <LoginForm path="/admin/login" onSuccess={reload} />
            </Card.Content>
          </Card>
        ) : error ? (
          <Notice icon={CloudSlash}>
            <span role="alert">{error}</span>
            <Button size="sm" variant="secondary" className="mt-2" onPress={retry}>
              Thử lại
            </Button>
          </Notice>
        ) : (
          <Spinner aria-label="Đang tải" />
        )}
      </main>
    )
  }

  const logout = async () => {
    try {
      await api("POST", "/admin/logout")
      setData(null)
      setSignedOut(true)
    } catch (cause) {
      toast.danger(errorMessage(cause))
    }
  }

  return (
    <AdminContext value={admin}>
      <div className="mx-auto w-full max-w-6xl px-5 py-6 lg:py-10">
        <header className="mb-6 flex items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold tracking-tight">Quản trị</h1>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onPress={() => setChangingPassword(true)}>
              <Key aria-hidden />
              Đổi mật khẩu
            </Button>
            <Button variant="ghost" size="sm" isIconOnly aria-label="Đăng xuất" onPress={logout}>
              <ArrowRightFromSquare aria-hidden />
            </Button>
          </div>
        </header>
        <main>
          <Tabs className="w-full">
            <Tabs.ListContainer className="w-full overflow-x-auto sm:w-fit">
              <Tabs.List aria-label="Mục quản trị">
                {SECTIONS.map(({ id, label }) => (
                  <Tabs.Tab key={id} id={id} className="whitespace-nowrap">
                    {label}
                    <Tabs.Indicator />
                  </Tabs.Tab>
                ))}
              </Tabs.List>
            </Tabs.ListContainer>
            {SECTIONS.map(({ id, Section }) => (
              <Tabs.Panel key={id} id={id} className="pt-6">
                <Section />
              </Tabs.Panel>
            ))}
          </Tabs>
        </main>
      </div>

      {changingPassword && <PasswordForm onClose={() => setChangingPassword(false)} />}

      <Modal.Backdrop isOpen={signedOut} isDismissable={false} isKeyboardDismissDisabled>
        <Modal.Container size="sm">
          <Modal.Dialog>
            <Modal.Header>
              <Modal.Heading>Phiên đã hết, đăng nhập lại</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <LoginForm path="/admin/login" onSuccess={reload} />
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </AdminContext>
  )
}

function PasswordForm({ onClose }: { onClose: () => void }) {
  const [current, setCurrent] = useState("")
  const [next, setNext] = useState("")
  return (
    <FormModal title="Đổi mật khẩu" onClose={onClose} method="POST" path="/password" body={() => ({ current, next })}>
      <TextInput label="Mật khẩu hiện tại" type="password" autoComplete="current-password" value={current} onChange={setCurrent} isRequired />
      <TextInput
        label="Mật khẩu mới"
        type="password"
        autoComplete="new-password"
        description={`Ít nhất ${MIN_PASSWORD} ký tự`}
        value={next}
        onChange={setNext}
        minLength={MIN_PASSWORD}
        isRequired
      />
    </FormModal>
  )
}
