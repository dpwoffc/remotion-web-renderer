'use client';

import { useState } from 'react';
import CodeEditor from '@/components/CodeEditor';
import VideoPreview from '@/components/VideoPreview';
import RenderButton from '@/components/RenderButton';

const DEFAULT_CODE = `import {useCurrentFrame, AbsoluteFill, interpolate, Easing} from 'remotion';

export const MyComposition = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#0f0f0f', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{
        fontSize: 120,
        color: 'white',
        scale: interpolate(frame, [0, 20], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.34, 1.56, 0.64, 1),
        }),
      }}>
        Hello World
      </div>
    </AbsoluteFill>
  );
};`;

export default function Home() {
  const [code, setCode] = useState(DEFAULT_CODE);

  return (
    <main style={{ padding: 24, fontFamily: 'system-ui, sans-serif', maxWidth: 1400, margin: '0 auto' }}>
      <h1 style={{ marginBottom: 8 }}>Remotion Web Renderer</h1>
      <p style={{ color: '#666', marginBottom: 24 }}>
        Tulis kode komponen video, lihat preview, lalu unduh hasilnya. Semua proses terjadi di browser Anda.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <div>
          <h2 style={{ fontSize: 16, marginBottom: 8 }}>Kode Video</h2>
          <CodeEditor value={code} onChange={setCode} />
        </div>

        <div>
          <h2 style={{ fontSize: 16, marginBottom: 8 }}>Preview</h2>
          <VideoPreview code={code} />
          <div style={{ marginTop: 16 }}>
            <RenderButton code={code} />
          </div>
        </div>
      </div>
    </main>
  );
}
