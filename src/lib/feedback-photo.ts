export function createAvatarCrop(editor: HTMLElement, onChange: () => void) {
  const canvas = editor.querySelector<HTMLCanvasElement>('#avatar')!;
  const zoom = editor.querySelector<HTMLInputElement>('#zoom')!;
  const value = editor.querySelector<HTMLOutputElement>('#zoom-value')!;
  const context = canvas.getContext('2d')!;
  let image: ImageBitmap | undefined;
  let centerX = 0;
  let centerY = 0;
  let side = 0;
  let drag: PointerEvent | undefined;

  // Keep the crop in source pixels so resizing the page preserves the framing.
  function render() {
    if (!image) return;
    side = (Math.min(image.width, image.height) * 100) / zoom.valueAsNumber;
    const half = side / 2;
    centerX = Math.max(half, Math.min(image.width - half, centerX));
    centerY = Math.max(half, Math.min(image.height - half, centerY));
    value.value = zoom.value + '%';
    zoom.setAttribute('aria-valuetext', value.value);

    context.fillStyle = 'white';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(
      image,
      centerX - half,
      centerY - half,
      side,
      side,
      0,
      0,
      canvas.width,
      canvas.height,
    );
    onChange();
  }

  function reset() {
    if (!image) return;
    centerX = image.width / 2;
    centerY = image.height / 2;
    zoom.value = zoom.min;
    render();
  }

  function move(dx: number, dy: number) {
    const scale = side / canvas.getBoundingClientRect().width;
    centerX -= dx * scale;
    centerY -= dy * scale;
    render();
  }

  zoom.addEventListener('input', render);
  editor.querySelector('#reset-crop')!.addEventListener('click', reset);

  canvas.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    canvas.setPointerCapture(event.pointerId);
    drag = event;
  });

  let moved = false;
  canvas.addEventListener('pointermove', (event) => {
    if (!drag || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.clientX;
    const dy = event.clientY - drag.clientY;
    if (!moved && Math.hypot(dx, dy) < 3) return;
    moved = true;
    move(dx, dy);
    drag = event;
  });

  canvas.addEventListener('pointerup', (event) => {
    if (drag?.pointerId !== event.pointerId || moved) return;
    const rect = canvas.getBoundingClientRect();
    move(
      rect.left + rect.width / 2 - event.clientX,
      rect.top + rect.height / 2 - event.clientY,
    );
  });

  canvas.addEventListener('lostpointercapture', () => {
    drag = undefined;
    moved = false;
  });

  canvas.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 12 : 3;
    switch (event.key) {
      case 'ArrowLeft':
        move(-step, 0);
        break;
      case 'ArrowRight':
        move(step, 0);
        break;
      case 'ArrowUp':
        move(0, -step);
        break;
      case 'ArrowDown':
        move(0, step);
        break;
      default:
        return;
    }
    event.preventDefault();
  });

  return {
    load(bitmap: ImageBitmap) {
      image = bitmap;
      canvas.width = canvas.height = Math.min(640, image.width, image.height);
      reset();
      editor.hidden = false;
    },
    clear() {
      image?.close();
      image = undefined;
      drag = undefined;
      moved = false;
      canvas.width = 0;
      editor.hidden = true;
    },
  };
}

export async function uploadPhoto(canvas: HTMLCanvasElement) {
  // Netlify's Vite emulator reads function request bodies as text.
  const response = await fetch('/.netlify/functions/feedback-photo', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ photo: canvas.toDataURL('image/jpeg', 0.9) }),
  });
  if (!response.ok) throw new Error('Photo upload failed');
  const { key, token } = await response.json();
  if (typeof key !== 'string' || typeof token !== 'string') {
    throw new Error('Missing photo reference');
  }
  const downloadUrl = new URL(`/feedback/photo/${token}`, window.location.origin);
  return { key, downloadUrl: downloadUrl.href };
}
