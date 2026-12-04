// Runs automatically after "npm run build" (npm's postbuild hook).
// Electron ships ~50 language files and a Chromium license doc that
// CieslarSpammer's UI (PL/EN only) never uses — this strips them so the
// shipped .exe folder isn't carrying dead weight.

const fs = require('fs')
const path = require('path')

const outDir = path.join(__dirname, '..', 'CieslarSpammer-win32-x64')
const localesDir = path.join(outDir, 'locales')
const keepLocales = new Set(['pl.pak', 'en-US.pak'])

if (fs.existsSync(localesDir)) {
  for (const file of fs.readdirSync(localesDir)) {
    if (!keepLocales.has(file)) {
      fs.rmSync(path.join(localesDir, file))
    }
  }
  console.log(`locales trimmed, kept: ${[...keepLocales].join(', ')}`)
}

const licenseDoc = path.join(outDir, 'LICENSES.chromium.html')
if (fs.existsSync(licenseDoc)) {
  fs.rmSync(licenseDoc)
  console.log('removed LICENSES.chromium.html')
}
