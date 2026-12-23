export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string
  ) {
    super(message)
  }
}

/** Gọi API của cổng thông tin; lỗi luôn là ApiError kèm câu tiếng Việt để hiện cho người dùng */
export async function api<T = unknown>(method: "GET" | "POST" | "PUT" | "DELETE", path: string, body?: unknown): Promise<T> {
  let response: Response
  try {
    response = await fetch(`/api${path}`, {
      method,
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiError(0, "Không có kết nối mạng.")
  }
  const data = await response.json().catch(() => null)
  if (!response.ok || data === null) throw new ApiError(response.status, data?.message ?? "Có lỗi ở máy chủ. Thử lại sau.")
  return data as T
}

export const errorMessage = (error: unknown) => (error instanceof ApiError ? error.message : "Có lỗi xảy ra. Thử lại sau.")
