import { Chip } from "@heroui/react"
import { useState } from "react"

import { MIN_PASSWORD, type AdminUser, type UserInput } from "@shared/model"

import { useAdmin } from "./admin"
import { Collection, NameCollection, saveTo } from "./Collection"
import { FormModal, GroupsInput, SwitchInput, TextInput } from "./fields"

export function PeopleSection() {
  const { users, groups } = useAdmin().data
  return (
    <div className="flex flex-col gap-10">
      <Collection
        title="Người dùng"
        addLabel="Thêm người dùng"
        path="/users"
        items={users}
        nameOf={({ displayName }) => displayName}
        columns={[
          { label: "Tên hiển thị", cell: ({ displayName }) => <span className="font-medium">{displayName}</span> },
          { label: "Tên đăng nhập", cell: ({ username }) => username },
          {
            label: "Nhóm",
            cell: ({ groupIds }) =>
              groups
                .filter(({ id }) => groupIds.includes(id))
                .map(({ name }) => name)
                .join(", ") || "Chưa có",
          },
          {
            label: "Trạng thái",
            cell: ({ disabled }) => (
              <Chip size="sm" color={disabled ? "danger" : "success"}>
                {disabled ? "Đã khóa" : "Hoạt động"}
              </Chip>
            ),
          },
        ]}
        form={(user, onClose) => <UserForm user={user} onClose={onClose} />}
      />
      <NameCollection title="Nhóm" noun="nhóm" path="/groups" items={groups} />
    </div>
  )
}

function UserForm({ user, onClose }: { user: AdminUser | null; onClose: () => void }) {
  const [draft, setDraft] = useState(() => ({
    username: user?.username ?? "",
    displayName: user?.displayName ?? "",
    password: "",
    groupIds: user?.groupIds ?? [],
    disabled: user?.disabled ?? false,
  }))
  const set = (change: Partial<UserInput>) => setDraft((current) => ({ ...current, ...change }))

  return (
    <FormModal title={user ? "Sửa người dùng" : "Thêm người dùng"} onClose={onClose} {...saveTo("/users", user)} body={() => draft}>
      <TextInput label="Tên hiển thị" value={draft.displayName} onChange={(displayName) => set({ displayName })} maxLength={100} isRequired />
      <TextInput label="Tên đăng nhập" autoComplete="off" value={draft.username} onChange={(username) => set({ username })} maxLength={50} isRequired />
      <TextInput
        label={user ? "Mật khẩu mới" : "Mật khẩu"}
        type="password"
        autoComplete="new-password"
        description={user ? "Bỏ trống nếu không đổi" : `Ít nhất ${MIN_PASSWORD} ký tự`}
        value={draft.password}
        onChange={(password) => set({ password })}
        minLength={MIN_PASSWORD}
        isRequired={!user}
      />
      <GroupsInput label="Nhóm" value={draft.groupIds} onChange={(groupIds) => set({ groupIds })} />
      {user && <SwitchInput label="Khóa tài khoản" value={draft.disabled} onChange={(disabled) => set({ disabled })} />}
    </FormModal>
  )
}
