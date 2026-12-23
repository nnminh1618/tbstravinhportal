import { Pencil, Plus, TrashBin } from "@gravity-ui/icons"
import { Button, EmptyState, Table } from "@heroui/react"
import { useState, type ReactNode } from "react"

import { DeleteDialog, FormModal, TextInput } from "./fields"

type Item = { id: number }

type CollectionProps<T extends Item> = {
  title: string
  addLabel: string
  /** Đường dẫn API, vd "/apps" */
  path: string
  items: T[]
  nameOf: (item: T) => string
  /** Cột đầu là tên của dòng */
  columns: { label: string; cell: (item: T) => ReactNode }[]
  /** Form thêm (item = null) hoặc sửa */
  form: (item: T | null, onClose: () => void) => ReactNode
}

/** Một danh sách quản trị: bảng, nút thêm, sửa, xóa */
export function Collection<T extends Item>({ title, addLabel, path, items, nameOf, columns, form }: CollectionProps<T>) {
  const [editing, setEditing] = useState<T | "new" | null>(null)
  const [deleting, setDeleting] = useState<T | null>(null)
  const close = () => setEditing(null)

  return (
    <section aria-label={title}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">{title}</h2>
        <Button size="sm" onPress={() => setEditing("new")}>
          <Plus aria-hidden />
          {addLabel}
        </Button>
      </div>

      <Table>
        <Table.ScrollContainer>
          <Table.Content aria-label={title}>
            <Table.Header>
              {columns.map(({ label }, index) => (
                <Table.Column key={label} id={label} isRowHeader={index === 0}>
                  {label}
                </Table.Column>
              ))}
              <Table.Column id="actions" className="w-24">
                <span className="sr-only">Thao tác</span>
              </Table.Column>
            </Table.Header>
            <Table.Body renderEmptyState={() => <EmptyState className="py-8 text-center">Chưa có mục nào</EmptyState>}>
              {items.map((item) => (
                <Table.Row key={item.id} id={item.id}>
                  {columns.map(({ label, cell }) => (
                    <Table.Cell key={label} className="whitespace-nowrap">
                      {cell(item)}
                    </Table.Cell>
                  ))}
                  <Table.Cell>
                    <div className="flex justify-end gap-1">
                      <Button isIconOnly size="sm" variant="ghost" aria-label={`Sửa ${nameOf(item)}`} onPress={() => setEditing(item)}>
                        <Pencil aria-hidden />
                      </Button>
                      <Button isIconOnly size="sm" variant="ghost" className="text-danger" aria-label={`Xóa ${nameOf(item)}`} onPress={() => setDeleting(item)}>
                        <TrashBin aria-hidden />
                      </Button>
                    </div>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>

      {editing && form(editing === "new" ? null : editing, close)}
      {deleting && <DeleteDialog name={nameOf(deleting)} path={`${path}/${deleting.id}`} onClose={() => setDeleting(null)} />}
    </section>
  )
}

/** Thêm → POST /path, sửa → PUT /path/:id */
export const saveTo = (path: string, item: Item | null) =>
  item ? ({ method: "PUT", path: `${path}/${item.id}` } as const) : ({ method: "POST", path } as const)

type Named = Item & { name: string }

/** Danh sách chỉ có tên: danh mục, nhóm */
export function NameCollection({ noun, ...props }: { title: string; noun: string; path: string; items: Named[] }) {
  return (
    <Collection
      {...props}
      addLabel={`Thêm ${noun}`}
      nameOf={({ name }) => name}
      columns={[{ label: "Tên", cell: ({ name }) => name }]}
      form={(item, onClose) => <NameForm noun={noun} path={props.path} item={item} onClose={onClose} />}
    />
  )
}

function NameForm({ noun, path, item, onClose }: { noun: string; path: string; item: Named | null; onClose: () => void }) {
  const [name, setName] = useState(item?.name ?? "")
  return (
    <FormModal title={`${item ? "Sửa" : "Thêm"} ${noun}`} onClose={onClose} {...saveTo(path, item)} body={() => ({ name })}>
      <TextInput label="Tên" value={name} onChange={setName} maxLength={60} isRequired autoFocus />
    </FormModal>
  )
}
