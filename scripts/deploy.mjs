// Publishes dist/ to the gh-pages branch (GitHub Pages "deploy from a branch").
import { execSync } from 'node:child_process'
import fs from 'node:fs'
const run = (c, cwd = 'dist') => execSync(c, { cwd, stdio: 'inherit' })
fs.writeFileSync('dist/.nojekyll', '')
const remote = execSync('git remote get-url origin').toString().trim()
fs.rmSync('dist/.git', { recursive: true, force: true })
run('git init -q -b gh-pages')
run('git add -A')
run('git commit -q -m "Deploy"')
run(`git push -q -f ${remote} gh-pages`)
fs.rmSync('dist/.git', { recursive: true, force: true })
console.log('Deployed to gh-pages')
