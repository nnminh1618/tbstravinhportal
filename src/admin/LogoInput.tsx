import { Label, ListBox } from "@heroui/react"

import { COLOR_KEYS, ICON_KEYS, type ColorKey, type IconKey } from "@shared/model"

import { AppTile } from "@/components/AppTile"
import { APP_COLORS, APP_ICON_LABELS, APP_ICONS } from "@/data/appIcons"

import { ImageLinkInput } from "./fields"

export type LogoValue = { icon: IconKey; color: ColorKey; logoUrl: string | null }

/** Logo app: dán link ảnh, hoặc để trống link rồi chọn icon + màu nền */
export function LogoInput({ value, onChange }: { value: LogoValue; onChange: (value: LogoValue) => void }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-start gap-4">
        <AppTile {...value} className="size-16" />
        <div className="flex-1">
          <ImageLinkInput
            label="Link logo"
            description="Để trống thì dùng icon bên dưới"
            value={value.logoUrl}
            onChange={(logoUrl) => onChange({ ...value, logoUrl })}
          />
        </div>
      </div>

      {!value.logoUrl && (
        <>
          <Label>Icon</Label>
          <ListBox
            aria-label="Icon"
            layout="grid"
            selectionMode="single"
            disallowEmptySelection
            selectedKeys={[value.icon]}
            onSelectionChange={(keys) => onChange({ ...value, icon: [...(keys as Set<IconKey>)][0]! })}
            className="grid max-h-44 grid-cols-[repeat(auto-fill,2.5rem)] justify-between gap-1 overflow-y-auto rounded-xl bg-default p-2"
          >
            {ICON_KEYS.map((key) => {
              const Icon = APP_ICONS[key]
              return (
                <ListBox.Item
                  key={key}
                  id={key}
                  textValue={APP_ICON_LABELS[key]}
                  aria-label={APP_ICON_LABELS[key]}
                  className="mt-0 grid size-10 min-h-0 place-content-center p-0 data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground"
                >
                  <Icon className="size-5" aria-hidden />
                </ListBox.Item>
              )
            })}
          </ListBox>
          <Label>Màu nền</Label>
          <ListBox
            aria-label="Màu nền"
            layout="grid"
            selectionMode="single"
            disallowEmptySelection
            selectedKeys={[value.color]}
            onSelectionChange={(keys) => onChange({ ...value, color: [...(keys as Set<ColorKey>)][0]! })}
            className="flex w-full flex-row flex-wrap gap-2 p-1"
          >
            {COLOR_KEYS.map((key) => (
              <ListBox.Item
                key={key}
                id={key}
                textValue={APP_COLORS[key].label}
                aria-label={APP_COLORS[key].label}
                className={`mt-0 size-8 min-h-0 w-8 rounded-full bg-linear-to-b p-0 data-[selected=true]:ring-2 data-[selected=true]:ring-accent data-[selected=true]:ring-offset-2 ${APP_COLORS[key].tile}`}
              >
                {" "}
              </ListBox.Item>
            ))}
          </ListBox>
        </>
      )}
    </div>
  )
}
