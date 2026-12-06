#!/usr/bin/env python3
"""Optional desktop-side OCR / QR extraction. No networking or automatic navigation."""
import argparse
import io
import os
from pathlib import Path
import shutil
import subprocess
import sys
from PIL import Image, ImageOps

Image.MAX_IMAGE_PIXELS = 16_000_000
MAX_BYTES = 10 * 1024 * 1024
MAX_PIXELS = 16_000_000

def load_image(path):
    p = Path(path)
    if not p.is_file() or p.stat().st_size > MAX_BYTES:
        raise ValueError('Select an image file of at most 10 MB.')
    with Image.open(p) as im:
        if im.format not in ('PNG', 'JPEG', 'WEBP'):
            raise ValueError('Use PNG, JPEG or WebP.')
        if im.width * im.height > MAX_PIXELS:
            raise ValueError('Image exceeds 16 megapixels.')
        return ImageOps.exif_transpose(im).convert('RGB')

def extract(path, mode='ocr', language='eng'):
    image = load_image(path)
    if mode == 'qr':
        try:
            import cv2
            import numpy as np
        except ImportError as exc:
            raise RuntimeError('Install opencv-python to use QR extraction.') from exc
        gray = cv2.cvtColor(np.asarray(image), cv2.COLOR_RGB2GRAY)
        detector = cv2.QRCodeDetector()
        ok, payloads, _, _ = detector.detectAndDecodeMulti(gray)
        if not ok or not any(payloads):
            payload, _, _ = detector.detectAndDecode(gray)
            payloads = [payload] if payload else []
        result = '\n'.join(p for p in payloads if p)
        if not result:
            raise ValueError('No readable QR payload found.')
    else:
        if language not in ('eng', 'hin', 'eng+hin'):
            raise ValueError('Language must be eng, hin or eng+hin.')
        executable = os.environ.get('TESSERACT_CMD') or shutil.which('tesseract')
        if not executable:
            raise RuntimeError('Install Tesseract OCR locally and add it to PATH, or set TESSERACT_CMD.')
        buf = io.BytesIO(); image.save(buf, format='PNG')
        completed = subprocess.run([executable, 'stdin', 'stdout', '-l', language, '--psm', '6'], input=buf.getvalue(), capture_output=True, timeout=45, check=False)
        if completed.returncode:
            raise RuntimeError('Tesseract failed. Check that the selected language data is installed.')
        result = completed.stdout.decode('utf-8', errors='replace').strip()
        if not result:
            raise ValueError('No readable text found.')
    return result

def gui():
    import tkinter as tk
    from tkinter import filedialog, messagebox, ttk
    import queue
    import threading
    root = tk.Tk(); root.title('ScamLens Vision — offline extraction'); root.geometry('740x530')
    frame = ttk.Frame(root, padding=18); frame.pack(fill='both', expand=True)
    ttk.Label(frame, text='ScamLens Vision', font=('Arial',20,'bold')).pack(anchor='w')
    ttk.Label(frame,text='Extract locally. Review text before copying into ScamLens. Never opens QR links.',wraplength=660).pack(anchor='w',pady=6)
    controls=ttk.Frame(frame); controls.pack(fill='x',pady=8)
    mode=tk.StringVar(value='ocr'); lang=tk.StringVar(value='eng')
    ttk.Combobox(controls,textvariable=mode,values=('ocr','qr'),state='readonly',width=9).pack(side='left',padx=4)
    ttk.Combobox(controls,textvariable=lang,values=('eng','hin','eng+hin'),state='readonly',width=10).pack(side='left',padx=4)
    output=tk.Text(frame,wrap='word',undo=True); status=tk.StringVar(value='Choose an image. Nothing is saved automatically.')
    jobs=queue.Queue()
    def poll():
        try: ok,value=jobs.get_nowait()
        except queue.Empty: root.after(100,poll); return
        select.configure(state='normal')
        if ok:
            output.delete('1.0','end'); output.insert('1.0',value); status.set('Extraction complete. Review for recognition errors.')
        else: status.set(value)
    def choose():
        path=filedialog.askopenfilename(filetypes=[('Images','*.png *.jpg *.jpeg *.webp')]);
        if not path:return
        select.configure(state='disabled'); status.set('Extracting on this device…'); m,l=mode.get(),lang.get()
        def work():
            try:jobs.put((True,extract(path,m,l)))
            except Exception as exc:jobs.put((False,str(exc)))
        threading.Thread(target=work,daemon=True).start();root.after(100,poll)
    select=ttk.Button(controls,text='Choose image',command=choose);select.pack(side='left',padx=4)
    def copy():
        root.clipboard_clear();root.clipboard_append(output.get('1.0','end-1c'));status.set('Copied to clipboard. Paste into ScamLens; clipboard contents may remain on the device.')
    ttk.Button(controls,text='Copy text',command=copy).pack(side='left',padx=4)
    ttk.Button(controls,text='Clear',command=lambda:output.delete('1.0','end')).pack(side='left',padx=4)
    output.pack(fill='both',expand=True);ttk.Label(frame,textvariable=status,wraplength=660).pack(anchor='w',pady=6)
    root.mainloop()

def main():
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('image',nargs='?');parser.add_argument('--mode',choices=['ocr','qr'],default='ocr');parser.add_argument('--lang',choices=['eng','hin','eng+hin'],default='eng');args=parser.parse_args()
    try:
        if args.image: print(extract(args.image,args.mode,args.lang))
        else: gui()
    except Exception as exc: print(str(exc),file=sys.stderr);return 1
    return 0
if __name__=='__main__':sys.exit(main())
