'use client';

import { Player } from '@remotion/player';
import { useMemo } from 'react';
import { compileRemotionCode } from '@/lib/compileRemotion';

interface Props {
  code: string;
}

export default function VideoPreview({ code }: Props) {
  const { Component, error } = useMemo(() => compileRemotionCode(code), [code]);

  if (error) {
    return (
      <div style={{ padding: 16, color: '#ff6b6b', background: '#2d2d2d', borderRadius: 8 }}>
        <strong>Kompilasi gagal:</strong>
        <pre style={{ whiteSpace: 'pre-wrap', marginTop: 8, fontSize: 13 }}>{error}</pre>
      </div>
    );
  }

  if (!Component) {
    return <div style={{ padding: 16, color: '#aaa' }}>Menunggu kode...</div>;
  }

  return (
    <Player
      component={Component}
      durationInFrames={150}
      fps={30}
      compositionWidth={1920}
      compositionHeight={1080}
      controls
      style={{ width: '100%', borderRadius: 8 }}
    />
  );
}
