import { toPng } from 'html-to-image';

export async function exportCanvas(el: HTMLElement) {
    const dataUrl = await toPng(el);
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = 'diagram.png';
    a.click();
}
