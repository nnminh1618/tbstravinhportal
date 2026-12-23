import {
  Alert,
  AlertDialog,
  Button,
  Checkbox,
  CheckboxGroup,
  Description,
  Form,
  Input,
  Label,
  ListBox,
  Modal,
  Select,
  Switch,
  TextField,
  toast,
} from "@heroui/react"
import { useState, type ComponentProps, type ReactNode } from "react"

import { AUDIENCES, type Access } from "@shared/model"

import { errorMessage } from "@/lib/api"
import { imageLink } from "@/lib/links"

import { useAdmin, type Method } from "./admin"

type TextInputProps = Omit<ComponentProps<typeof TextField>, "children"> & { label: string; description?: string; placeholder?: string }

export function TextInput({ label, description, placeholder, ...props }: TextInputProps) {
  return (
    <TextField variant="secondary" {...props}>
      <Label>{label}</Label>
      <Input placeholder={placeholder} />
      {description && <Description>{description}</Description>}
    </TextField>
  )
}

type SelectInputProps<T extends string | number> = {
  label: string
  options: readonly { id: T; label: string }[]
  value: T | null
  onChange: (value: T) => void
  isRequired?: boolean
}

export function SelectInput<T extends string | number>({ label, options, value, onChange, isRequired }: SelectInputProps<T>) {
  return (
    <Select variant="secondary" placeholder="Chọn" value={value} onChange={(key) => key !== null && onChange(key as T)} isRequired={isRequired}>
      <Label>{label}</Label>
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          {options.map((option) => (
            <ListBox.Item key={option.id} id={option.id} textValue={option.label}>
              {option.label}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
  )
}

export function SwitchInput({ label, value, onChange }: { label: string; value: boolean; onChange: (value: boolean) => void }) {
  return (
    <Switch isSelected={value} onChange={onChange}>
      <Switch.Content>
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        {label}
      </Switch.Content>
    </Switch>
  )
}

export function GroupsInput({ label, value, onChange }: { label: string; value: number[]; onChange: (value: number[]) => void }) {
  const { groups } = useAdmin().data
  if (!groups.length) return <p className="text-sm text-muted">Chưa có nhóm nào. Tạo nhóm ở mục Người dùng &amp; nhóm.</p>
  return (
    <CheckboxGroup variant="secondary" value={value.map(String)} onChange={(ids) => onChange(ids.map(Number))}>
      <Label>{label}</Label>
      {groups.map(({ id, name }) => (
        <Checkbox key={id} value={String(id)}>
          <Checkbox.Content>
            <Checkbox.Control>
              <Checkbox.Indicator />
            </Checkbox.Control>
            {name}
          </Checkbox.Content>
        </Checkbox>
      ))}
    </CheckboxGroup>
  )
}

/** Dán link ảnh. Link trang file trên GitHub tự đổi sang jsDelivr; trống = null */
export function ImageLinkInput({
  value,
  onChange,
  ...props
}: {
  label: string
  description?: string
  value: string | null
  onChange: (value: string | null) => void
}) {
  return (
    <TextInput
      {...props}
      type="url"
      placeholder="https://cdn.jsdelivr.net/gh/..."
      value={value ?? ""}
      onChange={(url) => onChange(imageLink(url.trim()) || null)}
    />
  )
}

const NO_CATEGORY = 0

export function CategoryInput({ value, onChange }: { value: number | null; onChange: (value: number | null) => void }) {
  const { categories } = useAdmin().data
  return (
    <SelectInput
      label="Danh mục"
      options={[...categories.map(({ id, name }) => ({ id, label: name })), { id: NO_CATEGORY, label: "Khác" }]}
      value={value ?? NO_CATEGORY}
      onChange={(id) => onChange(id === NO_CATEGORY ? null : id)}
    />
  )
}

export function useCategoryLabel() {
  const { categories } = useAdmin().data
  return ({ categoryId }: { categoryId: number | null }) => categories.find(({ id }) => id === categoryId)?.name ?? "Khác"
}

/** Ai được xem app, bài viết hoặc tài liệu */
export function AccessInput({ value, onChange }: { value: Access; onChange: (value: Access) => void }) {
  return (
    <>
      <SelectInput label="Ai được xem" options={AUDIENCES} value={value.audience} onChange={(audience) => onChange({ ...value, audience })} />
      {value.audience === "groups" && <GroupsInput label="Nhóm được xem" value={value.groupIds} onChange={(groupIds) => onChange({ ...value, groupIds })} />}
    </>
  )
}

export function useAccessLabel() {
  const { groups } = useAdmin().data
  return ({ audience, groupIds }: Access) =>
    audience === "everyone"
      ? "Mọi người"
      : audience === "members"
        ? "Đã đăng nhập"
        : groups
            .filter(({ id }) => groupIds.includes(id))
            .map(({ name }) => name)
            .join(", ")
}

type FormModalProps = {
  title: string
  onClose: () => void
  method: Method
  path: string
  /** Dữ liệu gửi đi, đọc lúc bấm Lưu */
  body: () => unknown
  children: ReactNode
}

/** Hộp thoại có form: Lưu → gọi API → tải lại dữ liệu → đóng; lỗi hiện ngay trong hộp thoại */
export function FormModal({ title, onClose, method, path, body, children }: FormModalProps) {
  const { call, refresh } = useAdmin()
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function save() {
    setPending(true)
    setError(null)
    try {
      await call(method, path, body())
      await refresh("Đã lưu")
      onClose()
    } catch (cause) {
      setError(errorMessage(cause))
      setPending(false)
    }
  }

  return (
    <Modal.Backdrop isOpen onOpenChange={(open) => !open && onClose()} isDismissable={false}>
      <Modal.Container scroll="outside">
        <Modal.Dialog>
          <Modal.CloseTrigger aria-label="Đóng" />
          <Modal.Header>
            <Modal.Heading>{title}</Modal.Heading>
          </Modal.Header>
          <Form
            onSubmit={(event) => {
              event.preventDefault()
              void save()
            }}
          >
            <Modal.Body className="flex flex-col gap-4 px-1 pt-3 pb-1">
              {children}
              {error && (
                <Alert status="danger" role="alert">
                  <Alert.Indicator />
                  <Alert.Content>
                    <Alert.Title>{error}</Alert.Title>
                  </Alert.Content>
                </Alert>
              )}
            </Modal.Body>
            <Modal.Footer>
              <Button variant="tertiary" onPress={onClose}>
                Hủy
              </Button>
              <Button type="submit" isPending={pending}>
                Lưu
              </Button>
            </Modal.Footer>
          </Form>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  )
}

export function DeleteDialog({ name, path, onClose }: { name: string; path: string; onClose: () => void }) {
  const { call, refresh } = useAdmin()
  const [pending, setPending] = useState(false)

  async function remove() {
    setPending(true)
    try {
      await call("DELETE", path)
      await refresh("Đã xóa")
    } catch (cause) {
      toast.danger(errorMessage(cause))
    }
    onClose()
  }

  return (
    <AlertDialog.Backdrop isOpen onOpenChange={(open) => !open && onClose()}>
      <AlertDialog.Container size="sm">
        <AlertDialog.Dialog>
          <AlertDialog.Header>
            <AlertDialog.Icon status="danger" />
            <AlertDialog.Heading>Xóa “{name}”?</AlertDialog.Heading>
          </AlertDialog.Header>
          <AlertDialog.Body>Không khôi phục lại được.</AlertDialog.Body>
          <AlertDialog.Footer>
            <Button variant="tertiary" onPress={onClose}>
              Hủy
            </Button>
            <Button variant="danger" isPending={pending} onPress={remove}>
              Xóa
            </Button>
          </AlertDialog.Footer>
        </AlertDialog.Dialog>
      </AlertDialog.Container>
    </AlertDialog.Backdrop>
  )
}
