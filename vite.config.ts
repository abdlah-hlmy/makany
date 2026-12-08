import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

function copyStaticDirs(dirs: string[]) {
  return {
    name: 'copy-static-site-dirs',
    apply: 'build' as const,
    closeBundle(error?: Error): void {
      if (error) {
        return;
      }
      const distDir = path.resolve(__dirname, 'dist');
      if (!fs.existsSync(distDir)) {
        return;
      }
      for (const dir of dirs) {
        const srcPath = path.resolve(__dirname, dir);
        const destPath = path.resolve(distDir, dir);
        if (fs.existsSync(srcPath)) {
          fs.cpSync(srcPath, destPath, {recursive: true, force: true});
        }
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [copyStaticDirs(['css', 'js', 'images'])],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          properties: path.resolve(__dirname, 'properties.html'),
          property: path.resolve(__dirname, 'property.html'),
          projects: path.resolve(__dirname, 'projects.html'),
          about: path.resolve(__dirname, 'about.html'),
          contact: path.resolve(__dirname, 'contact.html'),
          dashboard: path.resolve(__dirname, 'dashboard.html'),
        },
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
