'use client'
// src/components/VideoPlayer.tsx
// Video.js player with full Arabic subtitle (VTT) support

import { useEffect, useRef } from 'react'
import videojs from 'video.js'
import 'video.js/dist/video-js.css'

interface VideoPlayerProps {
  src: string
  subtitlesUrl?: string | null
  poster?: string
  onEnded?: () => void
}

export default function VideoPlayer({
  src,
  subtitlesUrl,
  poster,
  onEnded,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<ReturnType<typeof videojs> | null>(null)

  useEffect(() => {
    if (!videoRef.current) return

    const videoEl = document.createElement('video-js')
    videoEl.classList.add('vjs-big-play-centered')
    videoRef.current.appendChild(videoEl)

    const player = videojs(videoEl, {
      controls: true,
      autoplay: false,
      preload: 'auto',
      responsive: true,
      fluid: true,
      poster,
      sources: [{ src, type: 'video/mp4' }],
      playbackRates: [0.5, 0.75, 1, 1.25, 1.5, 2],
      // Arabic UI labels
      language: 'ar',
      languages: {
        ar: {
          Play: 'تشغيل',
          Pause: 'إيقاف',
          Mute: 'كتم الصوت',
          Unmute: 'إلغاء كتم الصوت',
          Fullscreen: 'ملء الشاشة',
          'Exit Fullscreen': 'الخروج من ملء الشاشة',
          'Playback Rate': 'سرعة التشغيل',
          Subtitles: 'الترجمة',
          'Subtitles off': 'إيقاف الترجمة',
          Captions: 'التعليق',
          'captions off': 'إيقاف التعليق',
          'Close Modal Dialog': 'إغلاق',
          'The media could not be loaded': 'تعذر تحميل الفيديو',
        },
      },
    })

    // Add Arabic subtitles track
    if (subtitlesUrl) {
      player.addRemoteTextTrack(
        {
          kind: 'subtitles',
          label: 'العربية',
          srclang: 'ar',
          src: subtitlesUrl,
          default: true,
        },
        false
      )
    }

    if (onEnded) player.on('ended', onEnded)

    playerRef.current = player

    return () => {
      if (playerRef.current && !playerRef.current.isDisposed()) {
        playerRef.current.dispose()
        playerRef.current = null
      }
    }
  }, [src, subtitlesUrl, poster, onEnded])

  return (
    <div
      style={{
        borderRadius: 12,
        overflow: 'hidden',
        background: '#000',
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
      }}
    >
      <div ref={videoRef} />
    </div>
  )
}
