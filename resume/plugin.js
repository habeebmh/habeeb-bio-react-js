import { fileURLToPath } from 'node:url';
import { runnerImport } from 'vite';

const entry = fileURLToPath(new URL('./render.jsx', import.meta.url));

export default function resumePdf() {
  return {
    name: 'resume-pdf',
    apply: 'build',
    async generateBundle() {
      const { module } = await runnerImport(entry);
      this.emitFile({ type: 'asset', fileName: module.resumeFile, source: await module.renderResume() });
    },
  };
}
