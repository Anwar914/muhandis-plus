#!/usr/bin/env node
// scripts/translate-subtitles.mjs
//
// ARABIC SUBTITLE PIPELINE
// ────────────────────────
// 1. Whisper transcribes German audio → .srt
// 2. DeepL translates German SRT → Arabic
// 3. Saves Arabic .vtt file for Video.js
//
// Usage:
//   DEEPL_API_KEY=xxx node scripts/translate-subtitles.mjs video.mp4
//
// Requirements:
//   pip install openai-whisper
//   npm install node-fetch

import { execSync } from 'child_process'
import { readFileSync, writeFileSync, existsSync } from 'fs'
import { basename, extname, join } from 'path'
import fetch from 'node-fetch'

const DEEPL_API_KEY = process.env.DEEPL_API_KEY
const INPUT_FILE = process.argv[2]

if (!INPUT_FILE) {
  console.error('Usage: node translate-subtitles.mjs <video.mp4>')
  process.exit(1)
}

if (!DEEPL_API_KEY) {
  console.error('Error: DEEPL_API_KEY environment variable required')
  process.exit(1)
}

// ── Step 1: Whisper Transcription ────────────────
const baseName = basename(INPUT_FILE, extname(INPUT_FILE))
const srtFile = `${baseName}.srt`

console.log('🎙️  Transkribiere mit Whisper...')
execSync(
  `whisper "${INPUT_FILE}" --language de --output_format srt --output_dir .`,
  { stdio: 'inherit' }
)

// ── Step 2: Parse SRT ────────────────────────────
function parseSRT(content) {
  const blocks = content.trim().split(/\n\n+/)
  return blocks.map((block) => {
    const lines = block.split('\n')
    return {
      index: lines[0].trim(),
      time: lines[1].trim(),
      text: lines.slice(2).join('\n').trim(),
    }
  })
}

// ── Step 3: Translate with DeepL ────────────────
async function translateTexts(texts) {
  console.log(`🌍  Übersetze ${texts.length} Segmente ins Arabische...`)

  const response = await fetch('https://api-free.deepl.com/v2/translate', {
    method: 'POST',
    headers: {
      'Authorization': `DeepL-Auth-Key ${DEEPL_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      text: texts,
      source_lang: 'DE',
      target_lang: 'AR',
    }),
  })

  if (!response.ok) {
    throw new Error(`DeepL error: ${response.status} ${await response.text()}`)
  }

  const data = await response.json()
  return data.translations.map((t) => t.text)
}

// ── Step 4: Convert SRT time to VTT time ────────
function srtTimeToVTT(srtTime) {
  return srtTime.replace(',', '.')
}

// ── Step 5: Build Arabic VTT ─────────────────────
function buildVTT(blocks, translatedTexts) {
  let vtt = 'WEBVTT\n\n'
  blocks.forEach((block, i) => {
    vtt += `${block.index}\n`
    vtt += `${srtTimeToVTT(block.time)}\n`
    // Add RTL mark for Arabic text
    vtt += `\u202B${translatedTexts[i]}\u202C\n\n`
  })
  return vtt
}

// ── Main ─────────────────────────────────────────
async function main() {
  try {
    const srtContent = readFileSync(srtFile, 'utf-8')
    const blocks = parseSRT(srtContent)

    // Extract all German texts for batch translation
    const germanTexts = blocks.map((b) => b.text)

    // Translate in batches of 50 (DeepL limit)
    const batchSize = 50
    const allTranslated = []

    for (let i = 0; i < germanTexts.length; i += batchSize) {
      const batch = germanTexts.slice(i, i + batchSize)
      const translated = await translateTexts(batch)
      allTranslated.push(...translated)
      console.log(`  ✓ Batch ${Math.floor(i / batchSize) + 1} übersetzt`)
    }

    // Build VTT file
    const vttContent = buildVTT(blocks, allTranslated)
    const outputFile = join('public', 'subtitles', `${baseName}-ar.vtt`)

    writeFileSync(outputFile, vttContent, 'utf-8')
    console.log(`\n✅ Arabische Untertitel gespeichert: ${outputFile}`)
    console.log(`   Einfügen in VideoPlayer: subtitlesUrl="/subtitles/${baseName}-ar.vtt"`)
  } catch (err) {
    console.error('Fehler:', err.message)
    process.exit(1)
  }
}

main()
