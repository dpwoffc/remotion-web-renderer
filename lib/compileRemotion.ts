import * as Babel from '@babel/standalone';
import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  Sequence,
} from 'remotion';

export interface CompilationResult {
  Component: React.ComponentType | null;
  error: string | null;
}

export function compileRemotionCode(code: string): CompilationResult {
  if (!code?.trim()) {
    return { Component: null, error: 'Kode kosong.' };
  }

  try {
    // 1. Hapus semua baris import (API akan disuntikkan manual)
    const codeWithoutImports = code.replace(/^import\s+.*$/gm, '').trim();

    // 2. Ekstrak body komponen dari pola "export const Nama = () => { ... }"
    const match = codeWithoutImports.match(
      /export\s+const\s+\w+\s*=\s*\(\s*\)\s*=>\s*\{([\s\S]*)\};?\s*$/
    );
    const componentBody = match ? match[1].trim() : codeWithoutImports;

    // 3. Bungkus kembali menjadi komponen dinamis
    const wrappedSource = `const DynamicComponent = () => {\n${componentBody}\n};`;

    // 4. Transpile JSX & TypeScript menjadi JavaScript biasa
    const transpiled = Babel.transform(wrappedSource, {
      presets: ['react', 'typescript'],
      filename: 'dynamic.tsx',
    });

    // Cek null DAN cek code — memenuhi strict null check TypeScript
    if (!transpiled || !transpiled.code) {
      return { Component: null, error: 'Transpilasi gagal: hasil kosong.' };
    }

    // 5. Buat komponen dengan menyuntikkan API Remotion yang diizinkan
    const createComponent = new Function(
      'React',
      'AbsoluteFill',
      'useCurrentFrame',
      'useVideoConfig',
      'spring',
      'interpolate',
      'Easing',
      'Sequence',
      `${transpiled.code}\nreturn DynamicComponent;`
    );

    const Component = createComponent(
      React,
      AbsoluteFill,
      useCurrentFrame,
      useVideoConfig,
      spring,
      interpolate,
      Easing,
      Sequence
    );

    return { Component, error: null };
  } catch (error) {
    return {
      Component: null,
      error: error instanceof Error ? error.message : 'Error kompilasi tidak diketahui',
    };
  }
}
