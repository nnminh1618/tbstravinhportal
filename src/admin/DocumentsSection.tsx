import { useState } from "react"

import type { AdminDocument, DocumentInput } from "@shared/model"

import { AppTile } from "@/components/AppTile"
import { documentKind } from "@/lib/links"

import { useAdmin } from "./admin"
import { Collection, saveTo } from "./Collection"
import { AccessInput, CategoryInput, FormModal, TextInput, useAccessLabel, useCategoryLabel } from "./fields"

export function DocumentsSection() {
  const { documents } = useAdmin().data
  const accessLabel = useAccessLabel()
  const categoryLabel = useCategoryLabel()
  return (
    <Collection
      title="Tài liệu"
      addLabel="Thêm tài liệu"
      path="/documents"
      items={documents}
      nameOf={({ name }) => name}
      columns={[
        {
          label: "Tài liệu",
          cell: ({ name, url }) => {
            const { label, ...tile } = documentKind(url)
            return (
              <span className="flex min-w-48 items-center gap-3">
                <AppTile {...tile} className="size-10" />
                <span className="flex flex-col">
                  <span className="font-medium">{name}</span>
                  <span className="text-xs text-muted">{label}</span>
                </span>
              </span>
            )
          },
        },
        { label: "Danh mục", cell: categoryLabel },
        { label: "Ai được xem", cell: accessLabel },
      ]}
      form={(document, onClose) => <DocumentForm document={document} onClose={onClose} />}
    />
  )
}

function DocumentForm({ document, onClose }: { document: AdminDocument | null; onClose: () => void }) {
  const [draft, setDraft] = useState<DocumentInput>(() => ({
    name: document?.name ?? "",
    url: document?.url ?? "",
    categoryId: document?.categoryId ?? null,
    audience: document?.audience ?? "everyone",
    groupIds: document?.groupIds ?? [],
  }))
  const set = (change: Partial<DocumentInput>) => setDraft((current) => ({ ...current, ...change }))

  return (
    <FormModal title={document ? "Sửa tài liệu" : "Thêm tài liệu"} onClose={onClose} {...saveTo("/documents", document)} body={() => draft}>
      <TextInput label="Tên tài liệu" value={draft.name} onChange={(name) => set({ name })} maxLength={200} isRequired />
      <TextInput
        label="Link Google"
        type="url"
        placeholder="https://docs.google.com/..."
        description="Quyền mở file vẫn theo cài đặt chia sẻ trong Google"
        value={draft.url}
        onChange={(url) => set({ url })}
        isRequired
      />
      <CategoryInput value={draft.categoryId} onChange={(categoryId) => set({ categoryId })} />
      <AccessInput value={draft} onChange={set} />
    </FormModal>
  )
}
