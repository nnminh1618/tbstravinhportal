import { ArrowLeft, ArrowUpRightFromSquare, CloudSlash } from "@gravity-ui/icons"
import { Button, Card, Link, Skeleton } from "@heroui/react"
import { useCallback, useEffect, useState } from "react"
import { useParams } from "react-router-dom"

import type { PostDetail } from "@shared/model"

import { Notice } from "@/components/Notice"
import { PageTitle } from "@/components/PageTitle"
import { PostMeta } from "@/components/PostList"
import { usePortal } from "@/data/portal"
import { api, ApiError, errorMessage } from "@/lib/api"
import { videoEmbed } from "@/lib/links"

import { NotFoundPage } from "./NotFoundPage"

export function PostPage() {
  const { id } = useParams()
  const user = usePortal().data?.user?.username
  // Đổi bài hoặc đổi người đăng nhập: bỏ bài đang hiện, hỏi lại máy chủ xem còn được đọc không
  return <PostView key={`${id}/${user}`} id={id!} />
}

function PostView({ id }: { id: string }) {
  const [post, setPost] = useState<PostDetail | null>(null)
  const [error, setError] = useState<unknown>(null)

  const load = useCallback(() => {
    let active = true
    setError(null)
    api<PostDetail>("GET", `/posts/${encodeURIComponent(id)}`).then(
      (result) => active && setPost(result),
      (cause) => active && setError(cause)
    )
    return () => {
      active = false
    }
  }, [id])
  useEffect(load, [load])

  if (error instanceof ApiError && error.status === 404) return <NotFoundPage />
  if (error) {
    return (
      <Notice icon={CloudSlash}>
        <span role="alert">{errorMessage(error)}</span>
        <Button size="sm" variant="secondary" className="mt-2" onPress={() => void load()}>
          Thử lại
        </Button>
      </Notice>
    )
  }
  if (!post) {
    return (
      <div role="status" aria-label="Đang tải" className="flex flex-col gap-4">
        <Skeleton className="h-9 w-2/3 rounded-xl" />
        <Skeleton className="h-48 w-full rounded-3xl" />
      </div>
    )
  }

  return (
    <article>
      <Link href="/notifications" className="mb-4 gap-1.5 text-sm no-underline">
        <ArrowLeft className="size-4" aria-hidden />
        Thông báo
      </Link>
      <PageTitle>{post.title}</PageTitle>
      <Card className="motion-safe:animate-rise">
        <Card.Content className="gap-5">
          <PostMeta post={post} />
          {post.imageUrl && <PostImage key={post.imageUrl} url={post.imageUrl} title={post.title} />}
          {post.body && <p className="leading-relaxed wrap-anywhere whitespace-pre-wrap">{post.body}</p>}
          {post.videoUrl && <PostVideo url={post.videoUrl} title={post.title} />}
        </Card.Content>
      </Card>
    </article>
  )
}

function PostImage({ url, title }: { url: string; title: string }) {
  const [broken, setBroken] = useState(false)
  if (broken) return <OpenLink href={url}>Xem ảnh</OpenLink>
  return <img src={url} alt={`Ảnh: ${title}`} className="max-h-[70vh] w-full rounded-2xl object-contain" onError={() => setBroken(true)} />
}

function OpenLink({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} target="_blank" rel="noopener noreferrer" className="gap-1.5">
      {children}
      <ArrowUpRightFromSquare className="size-4" aria-hidden />
    </Link>
  )
}

function PostVideo({ url, title }: { url: string; title: string }) {
  const embed = videoEmbed(url)
  if (embed) {
    return (
      <iframe
        src={embed}
        title={`Video: ${title}`}
        loading="lazy"
        allow="fullscreen; encrypted-media; picture-in-picture"
        allowFullScreen
        className="aspect-video w-full rounded-2xl"
      />
    )
  }
  return <OpenLink href={url}>Xem video</OpenLink>
}
