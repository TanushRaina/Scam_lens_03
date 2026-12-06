"""Local integration checks; uses synthetic image fixtures, no external services."""
import tempfile
from pathlib import Path
import sys
import unittest
from PIL import Image, ImageDraw, ImageFont
import qrcode
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from vision.vision import extract, load_image

class VisionTests(unittest.TestCase):
    def test_ocr(self):
        with tempfile.TemporaryDirectory() as temp:
            p=Path(temp)/'screenshot.png'
            im=Image.new('RGB',(1000,240),'white');draw=ImageDraw.Draw(im)
            font=ImageFont.truetype('DejaVuSans.ttf',40)
            draw.text((40,45),'Please verify the sender.',font=font,fill='black')
            draw.text((40,110),'Do not share your password.',font=font,fill='black');im.save(p)
            text=extract(p)
            self.assertIn('verify the sender',text.lower());self.assertIn('do not share your password',text.lower())
    def test_qr(self):
        with tempfile.TemporaryDirectory() as temp:
            p=Path(temp)/'qr.png';qrcode.make('https://example.org/').save(p)
            self.assertEqual(extract(p,'qr'),'https://example.org/')
    def test_no_qr(self):
        with tempfile.TemporaryDirectory() as temp:
            p=Path(temp)/'blank.png';Image.new('RGB',(120,120),'white').save(p)
            with self.assertRaisesRegex(ValueError,'No readable QR'):extract(p,'qr')
    def test_invalid_file(self):
        with tempfile.TemporaryDirectory() as temp:
            p=Path(temp)/'bad.txt';p.write_text('not an image')
            with self.assertRaises(Exception):load_image(p)
    def test_size(self):
        with tempfile.TemporaryDirectory() as temp:
            p=Path(temp)/'oversized.png';Image.new('RGB',(4100,4100),'white').save(p)
            with self.assertRaises(ValueError):load_image(p)
if __name__=='__main__':unittest.main(verbosity=2)
