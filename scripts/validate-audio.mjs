import { readFileSync, statSync } from 'node:fs'
const list = JSON.parse(readFileSync('scripts/narration-scripts.json','utf8'))
let bytes = 0
for (const item of list) {
  const file = `public/${item.audio}`
  const data = readFileSync(file)
  // ffmpeg-generated MP3 files carry an ID3 tag; decoding is separately tested.
  if (data.toString('ascii',0,3) !== 'ID3') throw new Error(`${file}: missing MP3 ID3 header`)
  if (statSync(file).size < 10000) throw new Error(`${file}: unexpectedly short audio`)
  bytes += data.length
  console.log(`${item.id.padEnd(24)} ${Math.round(data.length/1024)} KiB  OK`)
}
console.log(`${list.length} introductions / ${(bytes/1024/1024).toFixed(2)} MiB`)
