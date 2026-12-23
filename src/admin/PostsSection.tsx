import { PinFill } from "@gravity-ui/icons"
import { Chip, Label, TextArea, TextField } from "@heroui/react"
import { useState } from "react"

import { POST_KINDS, type AdminPost, type PostInput } from "@shared/model"

import { useAdmin } from "./admin"
import { Collection, saveTo } from "./Collection"
import { AccessInput, FormModal, ImageLinkInput, SelectInput, SwitchInput, TextInput, useAccessLabel } from "./fields"

export function PostsSection() {
  const { posts } = useAdmin().data
  const accessLabel = useAccessLabel()
  return (
    <Collection
      title="Tin tức & thông báo"
      addLabel="Thêm bài"
      path="/posts"
      items={posts}
      nameOf={({ title }) => title}
      columns={[
        {
          label: "Tiêu đề",
          cell: (post) => (
            <span className="flex min-w-48 items-center gap-2 font-medium">
              {post.pinned && <PinFill className="size-3.5 shrink-0" role="img" aria-label="Đã ghim" />}
              {post.title}
            </span>
          ),
        },
        { label: "Loại", cell: (post) => POST_KINDS.find(({ id }) => id === post.kind)!.label },
        {
          label: "Trạng thái",
          cell: (post) => (
            <Chip size="sm" color={post.published ? "success" : "default"}>
              {post.published ? "Đã đăng" : "Nháp"}
            </Chip>
          ),
        },
        { label: "Ai được xem", cell: accessLabel },
      ]}
      form={(post, onClose) => <PostForm post={post} onClose={onClose} />}
    />
  )
}

function PostForm({ post, onClose }: { post: AdminPost | null; onClose: () => void }) {
  const [draft, setDraft] = useState<PostInput>(() => ({
    kind: post?.kind ?? "notice",
    title: post?.title ?? "",
    body: post?.body ?? "",
    imageUrl: post?.imageUrl ?? null,
    videoUrl: post?.videoUrl ?? null,
    pinned: post?.pinned ?? false,
    published: post?.published ?? true,
    audience: post?.audience ?? "everyone",
    groupIds: post?.groupIds ?? [],
  }))
  const set = (change: Partial<PostInput>) => setDraft((current) => ({ ...current, ...change }))

  return (
    <FormModal title={post ? "Sửa bài" : "Thêm bài"} onClose={onClose} {...saveTo("/posts", post)} body={() => draft}>
      <SelectInput label="Loại" options={POST_KINDS} value={draft.kind} onChange={(kind) => set({ kind })} />
      <TextInput label="Tiêu đề" value={draft.title} onChange={(title) => set({ title })} maxLength={200} isRequired />
      <TextField variant="secondary" value={draft.body} onChange={(body) => set({ body })} maxLength={20_000}>
        <Label>Nội dung</Label>
        <TextArea rows={8} />
      </TextField>
      <ImageLinkInput label="Link ảnh" value={draft.imageUrl} onChange={(imageUrl) => set({ imageUrl })} />
      {draft.imageUrl && (
        <img
          key={draft.imageUrl}
          src={draft.imageUrl}
          alt="Ảnh không tải được, kiểm tra lại link"
          className="max-h-40 rounded-xl object-contain text-sm text-muted"
        />
      )}
      <TextInput
        label="Link video"
        type="url"
        placeholder="https://youtu.be/..."
        description="YouTube và Google Drive xem được ngay trong bài"
        value={draft.videoUrl ?? ""}
        onChange={(url) => set({ videoUrl: url.trim() || null })}
      />
      <AccessInput value={draft} onChange={set} />
      <SwitchInput label="Ghim lên đầu" value={draft.pinned} onChange={(pinned) => set({ pinned })} />
      <SwitchInput label="Đăng (tắt = lưu nháp)" value={draft.published} onChange={(published) => set({ published })} />
    </FormModal>
  )
}
