import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const repo = process.env.REPO_NAME ?? ''
const isPages = process.env.GITHUB_PAGES === 'true'
const isUserOrgPage = repo.endsWith('.github.io')

export default defineConfig({
    plugins: [react()],
    base: isPages ? (isUserOrgPage || !repo ? '/' : `/${repo}/`) : '/',
})
