import { randomUUID } from 'node:crypto'
import { promises as fs } from 'node:fs'
import path from 'node:path'

const allowedTextFiles = new Set(['data/products.json', 'data/testimonials.json'])
const imagePattern = /^[a-z0-9]+(?:-[a-z0-9]+)*\.(?:webp|jpe?g|png)$/
const maxImageBytes = 2 * 1024 * 1024

export class ContentStoreError extends Error {
  status: number

  constructor(message: string, status = 500) {
    super(message)
    this.name = 'ContentStoreError'
    this.status = status
  }
}

function token() {
  return process.env.GITHUB_CONTENT_TOKEN?.trim()
}

function repo() {
  return process.env.GITHUB_CONTENT_REPO?.trim() || 'victorzahar/ofures-closet'
}

function branch() {
  return process.env.GITHUB_CONTENT_BRANCH?.trim() || 'main'
}

export function contentStoreMode(): 'github' | 'local' | 'unconfigured' {
  if (token()) return 'github'
  if (process.env.NODE_ENV !== 'production') return 'local'
  return 'unconfigured'
}

function githubUrl(file: string) {
  const repoPath = repo()
    .split('/')
    .map((part) => encodeURIComponent(part))
    .join('/')
  const filePath = file
    .split('/')
    .map((part) => encodeURIComponent(part))
    .join('/')
  return `https://api.github.com/repos/${repoPath}/contents/${filePath}?ref=${encodeURIComponent(branch())}`
}

function githubHeaders() {
  return {
    Authorization: `Bearer ${token()}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  }
}

async function githubFile(file: string): Promise<{ sha: string; content: string } | null> {
  const response = await fetch(githubUrl(file), {
    headers: githubHeaders(),
    cache: 'no-store',
  })

  if (response.status === 404) return null
  if (response.status === 401 || response.status === 403) {
    throw new ContentStoreError(
      'The GitHub token cannot read this repository. Check GITHUB_CONTENT_TOKEN.',
      502,
    )
  }
  if (!response.ok) {
    throw new ContentStoreError('GitHub could not read the content file.', 502)
  }

  const data = (await response.json()) as { sha: string; content?: string }
  return { sha: data.sha, content: data.content ?? '' }
}

async function writeGithubFile(
  file: string,
  content: string,
  message: string,
): Promise<void> {
  const current = await githubFile(file)
  const body = {
    message,
    content,
    branch: branch(),
    ...(current?.sha ? { sha: current.sha } : {}),
  }

  const response = await fetch(
    `https://api.github.com/repos/${repo()
      .split('/')
      .map((part) => encodeURIComponent(part))
      .join('/')}/contents/${file
      .split('/')
      .map((part) => encodeURIComponent(part))
      .join('/')}`,
    {
      method: 'PUT',
      headers: {
        ...githubHeaders(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    },
  )

  if (response.status === 401 || response.status === 403) {
    throw new ContentStoreError(
      'The GitHub token cannot write to this repository. Give it Contents: Read and write permission.',
      502,
    )
  }
  if (response.status === 409 || response.status === 422) {
    throw new ContentStoreError(
      'Someone else saved at the same time. Reload the page and try again.',
      409,
    )
  }
  if (!response.ok) {
    throw new ContentStoreError('GitHub could not save the content file.', 502)
  }
}

function localPath(file: string) {
  if (file.startsWith('data/')) {
    const name = file.slice('data/'.length)
    if (!/^[a-z0-9-]+\.json$/.test(name)) {
      throw new ContentStoreError('That content file is not allowed.', 400)
    }
    return path.join(process.cwd(), 'data', name)
  }

  if (file.startsWith('public/images/')) {
    const name = file.slice('public/images/'.length)
    if (!imagePattern.test(name)) {
      throw new ContentStoreError('That image name is not allowed.', 400)
    }
    return path.join(process.cwd(), 'public', 'images', name)
  }

  throw new ContentStoreError('That file path is not allowed.', 400)
}

export async function readTextFile(file: string): Promise<string | null> {
  if (!allowedTextFiles.has(file)) {
    throw new ContentStoreError('That content file is not allowed.', 400)
  }

  const mode = contentStoreMode()
  if (mode === 'github') {
    const current = await githubFile(file)
    if (!current) return null
    return Buffer.from(current.content, 'base64').toString('utf8')
  }
  if (mode === 'unconfigured') return null

  try {
    return await fs.readFile(localPath(file), 'utf8')
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null
    throw error
  }
}

export async function writeTextFile(
  file: string,
  content: string,
  message: string,
): Promise<void> {
  if (!allowedTextFiles.has(file)) {
    throw new ContentStoreError('That content file is not allowed.', 400)
  }

  const mode = contentStoreMode()
  if (mode === 'unconfigured') {
    throw new ContentStoreError(
      'The live content store is not set up yet. Add GITHUB_CONTENT_TOKEN in Vercel.',
      503,
    )
  }

  if (mode === 'github') {
    await writeGithubFile(file, Buffer.from(content, 'utf8').toString('base64'), message)
    return
  }

  const target = localPath(file)
  await fs.mkdir(path.dirname(target), { recursive: true })
  await fs.writeFile(target, content, 'utf8')
}

export async function storeProductImage(
  baseName: string,
  mimeType: string,
  base64: string,
): Promise<string> {
  const extensions: Record<string, string> = {
    'image/webp': 'webp',
    'image/jpeg': 'jpg',
    'image/png': 'png',
  }
  const extension = extensions[mimeType]
  if (!extension) {
    throw new ContentStoreError('Use a WebP, JPEG or PNG image.', 400)
  }

  const cleanBase =
    baseName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 50) || 'product'
  const fileName = `${cleanBase}-${randomUUID().slice(0, 8)}.${extension}`
  if (!imagePattern.test(fileName)) {
    throw new ContentStoreError('That image name is not allowed.', 400)
  }

  const bytes = Buffer.from(base64, 'base64')
  if (bytes.length === 0) throw new ContentStoreError('The image is empty.', 400)
  if (bytes.length > maxImageBytes) {
    throw new ContentStoreError('The image must be 2 MB or smaller.', 413)
  }

  const file = `public/images/${fileName}`
  const mode = contentStoreMode()
  if (mode === 'unconfigured') {
    throw new ContentStoreError(
      'The live content store is not set up yet. Add GITHUB_CONTENT_TOKEN in Vercel.',
      503,
    )
  }

  if (mode === 'github') {
    await writeGithubFile(
      file,
      base64,
      `Admin: add product image ${fileName}`,
    )
  } else {
    const target = localPath(file)
    await fs.mkdir(path.dirname(target), { recursive: true })
    await fs.writeFile(target, bytes)
  }

  return `/images/${fileName}`
}
