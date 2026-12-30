import { renderToBuffer } from '@react-pdf/renderer';
import { extractText } from 'unpdf';
import Resume from './Resume.jsx';

export { resumeFile } from '../src/facts.jsx';

export async function renderResume(element = <Resume />) {
  const pdf = await renderToBuffer(element);
  const { totalPages } = await extractText(new Uint8Array(pdf));
  if (totalPages !== 1) throw new Error(`The resume PDF must be one page, got ${totalPages}`);
  return pdf;
}
