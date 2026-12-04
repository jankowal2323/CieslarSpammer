// Shrinks node_modules/minecraft-data after install.
// CieslarSpammer only talks to Java Edition (pc) servers and only needs
// reasonably modern versions, but minecraft-data ships Bedrock data too
// and every PC version back to 2011 — together ~500MB. This removes what
// the app never uses, which is most of why the packaged app used to be
// huge. Safe to re-run; it just does nothing the second time.

const fs = require('fs')
const path = require('path')

const dataRoot = path.join(__dirname, '..', 'node_modules', 'minecraft-data', 'minecraft-data', 'data')

function rm(p) {
  if (fs.existsSync(p)) {
    fs.rmSync(p, { recursive: true, force: true })
    console.log('removed', path.relative(process.cwd(), p))
  }
}

// 1. Drop the heavy per-version Bedrock Edition data (mineflayer/CieslarSpammer
//    only ever talks to Java Edition servers, so none of these are used).
//    IMPORTANT: do NOT delete the whole "bedrock" folder — minecraft-data's own
//    code unconditionally requires bedrock/common/features.json at load time
//    even for a pure Java Edition connection, so removing it crashes the app
//    with "Cannot find module '../minecraft-data/data/bedrock/common/features.json'".
//    "common" and "latest" together are well under 1MB, so we keep those and
//    only remove the big per-version folders (hundreds of MB).
const bedrockDir = path.join(dataRoot, 'bedrock')
if (fs.existsSync(bedrockDir)) {
  const keepBedrock = new Set(['common', 'latest'])
  for (const name of fs.readdirSync(bedrockDir)) {
    if (!keepBedrock.has(name)) rm(path.join(bedrockDir, name))
  }
}

// 2. In the PC (Java Edition) folder, keep only 1.16+ releases plus the
//    "common" and "latest" shared folders; drop old snapshots/releases.
const pcDir = path.join(dataRoot, 'pc')
if (fs.existsSync(pcDir)) {
  const keep = (name) => {
    if (name === 'common' || name === 'latest') return true
    const m = name.match(/^1\.(\d+)/)
    if (m) return parseInt(m[1], 10) >= 16
    // anything not matching "1.x" (old snapshot codes, "0.30c", etc.) gets dropped,
    // except forward-looking version names like "26.1"
    return /^\d+\.\d+$/.test(name) && parseInt(name, 10) >= 20
  }
  for (const name of fs.readdirSync(pcDir)) {
    if (!keep(name)) rm(path.join(pcDir, name))
  }
}

console.log('minecraft-data trimmed.')
