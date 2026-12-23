import { expect, it } from "vitest"

import { documentKind, imageLink, videoEmbed } from "./links"

it.each([
  ["https://github.com/tbs/logo/blob/main/apps/a.png", "https://cdn.jsdelivr.net/gh/tbs/logo@main/apps/a.png"],
  ["https://github.com/tbs/logo/raw/refs/heads/main/a.png", "https://cdn.jsdelivr.net/gh/tbs/logo@main/a.png"],
  ["https://raw.githubusercontent.com/tbs/logo/refs/heads/main/a.png", "https://cdn.jsdelivr.net/gh/tbs/logo@main/a.png"],
  ["https://raw.githubusercontent.com/tbs/logo/main/apps/a.png", "https://cdn.jsdelivr.net/gh/tbs/logo@main/apps/a.png"],
  ["https://github.com/tbs/logo", "https://github.com/tbs/logo"],
  ["https://cdn.jsdelivr.net/gh/tbs/logo@1/a.png", "https://cdn.jsdelivr.net/gh/tbs/logo@1/a.png"],
  ["chưa gõ xong", "chưa gõ xong"],
])("imageLink %s", (url, expected) => expect(imageLink(url)).toBe(expected))

it.each([
  ["https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=3", "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"],
  ["https://youtu.be/dQw4w9WgXcQ?si=x", "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"],
  ["https://youtube.com/shorts/abc_-1", "https://www.youtube-nocookie.com/embed/abc_-1"],
  ["https://drive.google.com/file/d/1AbC/view?usp=sharing", "https://drive.google.com/file/d/1AbC/preview"],
  ["https://youtube.com/@tbs", null],
  ["https://youtube.com.evil.example/watch?v=abc", null],
  ["https://example.com/a.mp4", null],
])("videoEmbed %s", (url, expected) => expect(videoEmbed(url)).toBe(expected))

it("documentKind", () => {
  expect(documentKind("https://docs.google.com/spreadsheets/d/1/edit").label).toBe("Google Sheets")
  expect(documentKind("https://drive.google.com/drive/folders/1").label).toBe("Thư mục Drive")
  expect(documentKind("https://example.com/a").label).toBe("example.com")
})
