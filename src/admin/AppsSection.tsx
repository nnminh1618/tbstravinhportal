import { Chip } from "@heroui/react"
import { useState } from "react"

import { LEVELS, type AdminApp, type Level } from "@shared/model"

import { AppTile } from "@/components/AppTile"

import { useAdmin } from "./admin"
import { Collection, NameCollection, saveTo } from "./Collection"
import { AccessInput, CategoryInput, FormModal, SelectInput, TextInput, useAccessLabel, categoryLabel } from "./fields"
import { LogoInput } from "./LogoInput"

export function AppsSection() {
  const { apps, categories } = useAdmin().data
  const accessLabel = useAccessLabel()
  return (
    <div className="flex flex-col gap-10">
      <Collection
        title="Apps"
        addLabel="Thêm app"
        path="/apps"
        items={apps}
        nameOf={({ name }) => name}
        columns={[
          {
            label: "App",
            cell: (app) => (
              <span className="flex min-w-48 items-center gap-3">
                <AppTile icon={app.icon} color={app.color} logoUrl={app.logoUrl} className="size-10" />
                <span className="flex flex-col">
                  <span className="font-medium">{app.name}</span>
                  <span className="text-xs text-muted">{app.description}</span>
                </span>
              </span>
            ),
          },
          { label: "Cấp", cell: (app) => <Chip size="sm">{LEVELS.find(({ id }) => id === app.level)!.label}</Chip> },
          { label: "Danh mục", cell: categoryLabel(categories) },
          { label: "Ai được xem", cell: accessLabel },
        ]}
        form={(app, onClose) => <AppForm app={app} onClose={onClose} />}
      />
      <NameCollection title="Danh mục app" noun="danh mục" path="/categories" items={categories} />
    </div>
  )
}

function AppForm({ app, onClose }: { app: AdminApp | null; onClose: () => void }) {
  const { apps, categories } = useAdmin().data
  const [draft, setDraft] = useState(() => ({
    name: app?.name ?? "",
    description: app?.description ?? "",
    url: app?.url ?? "",
    categoryId: app?.categoryId ?? null,
    level: app?.level ?? (null as Level | null),
    icon: app?.icon ?? "star",
    color: app?.color ?? "blue",
    logoUrl: app?.logoUrl ?? null,
    sortOrder: String(app?.sortOrder ?? Math.max(0, ...apps.map(({ sortOrder }) => sortOrder)) + 1),
    audience: app?.audience ?? "everyone",
    groupIds: app?.groupIds ?? [],
  }))
  const set = (change: Partial<typeof draft>) => setDraft((current) => ({ ...current, ...change }))

  return (
    <FormModal title={app ? "Sửa app" : "Thêm app"} onClose={onClose} {...saveTo("/apps", app)} body={() => ({ ...draft, sortOrder: Number(draft.sortOrder) })}>
      <TextInput label="Tên app" value={draft.name} onChange={(name) => set({ name })} maxLength={60} isRequired />
      <LogoInput value={draft} onChange={({ icon, color, logoUrl }) => set({ icon, color, logoUrl })} />
      <TextInput label="URL" type="url" placeholder="https://" value={draft.url} onChange={(url) => set({ url })} isRequired />
      <TextInput label="Mô tả ngắn" value={draft.description} onChange={(description) => set({ description })} maxLength={200} />
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectInput label="Cấp" options={LEVELS} value={draft.level} onChange={(level) => set({ level })} isRequired />
        <CategoryInput categories={categories} value={draft.categoryId} onChange={(categoryId) => set({ categoryId })} />
      </div>
      <TextInput
        label="Thứ tự hiển thị"
        type="number"
        description="Số nhỏ đứng trước"
        value={draft.sortOrder}
        onChange={(sortOrder) => set({ sortOrder })}
        isRequired
      />
      <AccessInput value={draft} onChange={({ audience, groupIds }) => set({ audience, groupIds })} />
    </FormModal>
  )
}
