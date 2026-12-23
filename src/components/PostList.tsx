import { PinFill } from "@gravity-ui/icons"
import { Chip, Link } from "@heroui/react"

import { POST_KINDS, type Post } from "@shared/model"

import { NoNotices } from "./Notice"

const dateFormat = new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" })

/** Dòng phụ của bài: loại, ngày đăng, dấu ghim */
export function PostMeta({ post }: { post: Post }) {
  return (
    <span className="flex items-center gap-2 text-xs text-muted">
      <Chip size="sm" color={post.kind === "news" ? "accent" : "default"} variant="soft">
        {POST_KINDS.find(({ id }) => id === post.kind)!.label}
      </Chip>
      <time dateTime={post.publishedAt}>{dateFormat.format(new Date(post.publishedAt))}</time>
      {post.pinned && <PinFill className="size-3.5" role="img" aria-label="Đã ghim" />}
    </span>
  )
}

export function PostList({ posts }: { posts: Post[] }) {
  if (!posts.length) return <NoNotices />
  return (
    <ul className="divide-y divide-separator">
      {posts.map((post) => (
        <li key={post.id} className="py-1 first:pt-0 last:pb-0">
          <Link href={`/notifications/${post.id}`} className="flex w-full flex-col items-start gap-1.5 rounded-xl py-2 text-foreground no-underline">
            <PostMeta post={post} />
            <span className="line-clamp-2 font-medium">{post.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
