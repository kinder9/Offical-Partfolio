from PIL import Image
from pathlib import Path

source = Path('C:/Users/Sustem/Desktop/PArtfolio/frontend/public/IMG_4889 (1).svg')
out = Path('C:/Users/Sustem/Desktop/PArtfolio/frontend/public/profile-photo.png')
print('opening', source)
img = Image.open(source)
print('format', img.format, 'size', img.size)
img.save(out)
print('saved', out)
