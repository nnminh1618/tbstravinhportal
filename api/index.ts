import { createApp } from "../server/app.js"
import { postgres } from "../server/db.js"

const { DATABASE_URL, ADMIN_USERNAME, ADMIN_PASSWORD } = process.env

const app = createApp(DATABASE_URL ? postgres(DATABASE_URL) : null, { username: ADMIN_USERNAME, password: ADMIN_PASSWORD })

export default { fetch: (request: Request) => app.fetch(request) }
