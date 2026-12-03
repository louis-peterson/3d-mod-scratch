import { cpSync, copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import preact from '@preact/preset-vite';
import { defineConfig } from 'vitest/config';

const root = process.cwd();
const output = resolve(root, 'dist');

export default defineConfig({
  base: './',
  plugins: [
    preact(),
    {
      name: 'copy-classic-project-assets',
      apply: 'build',
      closeBundle() {
        mkdirSync(resolve(output, 'assets'), { recursive: true });
        cpSync(resolve(root, 'assets'), resolve(output, 'assets'), {
          recursive: true
        });
        copyFileSync(resolve(root, 'script.js'), resolve(output, 'script.js'));
      }
    }
  ],
  build: {
    outDir: output,
    rollupOptions: {
      input: {
        classic: resolve(root, 'index.html'),
        app: resolve(root, 'app/index.html')
      }
    }
  },
  test: {
    environment: 'node',
    include: ['app/src/**/*.test.{ts,tsx}']
  }
});
