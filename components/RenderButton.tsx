'use client';

import { useState } from 'react';
import { renderMediaOnWeb } from '@remotion/web-renderer';
import { compileRemotionCode } from '@/lib/compileRemotion';

interface Props {
  code: string;
}

export default function RenderButton({ code }: Props) {
  const [rendering, setRendering] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleRender = async () => {
    const { Component, error } = compileRemotionCode(code);
    if (error || !Component) {
      alert('Kode belum valid. Perbaiki error terlebih dahulu.');
      return;
    }

    setRendering(true);
    setProgress(0);

    try {
      // renderMediaOnWeb secara default menghasilkan MP4 dengan audio AAC
      const { getBlob } = await renderMediaOnWeb({
        composition: {
          component: Component,
          durationInFrames: 150, // 5 detik @ 30fps
          fps: 30,
          width: 1920,
          height: 1080,
          id: 'user-video',
        },
        onProgress: ({ progress: p }) => setProgress(Math.round(p * 100)),
      });

      const blob = await getBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'video.mp4';
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      alert('Render gagal: ' + (err instanceof Error ? err.message : 'Unknown error'));
    } finally {
      setRendering(false);
    }
  };

  return (
    <div>
      <button
        onClick={handleRender}
        disabled={rendering}
        style={{
          padding: '10px 24px',
          background: rendering ? '#555' : '#0070f3',
          color: 'white',
          border: 'none',
          borderRadius: 6,
          cursor: rendering ? 'not-allowed' : 'pointer',
          fontSize: 16,
        }}
      >
        {rendering ? `Merender... ${progress}%` : 'Unduh Video (MP4)'}
      </button>
    </div>
  );
}
