from PIL import Image
import os

os.makedirs('src/assets', exist_ok=True)

img_bg = Image.open('../ChatGPT Image Jun 3, 2026, 10_42_38 AM.png')
w, h = img_bg.size

# The image is 1024x1536. It has black grid lines.
# Width: 1024 / 2 = 512
# Height: 1536 / 3 = 512

margin_w = 4
margin_h = 4

for row in range(3):
    for col in range(2):
        left = col * 512 + margin_w
        top = row * 512 + margin_h
        right = (col + 1) * 512 - margin_w
        bottom = (row + 1) * 512 - margin_h
        
        cropped = img_bg.crop((left, top, right, bottom))
        cropped.save(f'src/assets/bg_{row}_{col}.png')

print("Backgrounds cropped!")
