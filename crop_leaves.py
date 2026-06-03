from PIL import Image
import os

img = Image.open('../ChatGPT Image Jun 3, 2026, 10_41_14 AM.png')
w, h = img.size

# Leaves part (top half roughly)
leaves_crop = img.crop((0, 0, 1024, 800))
leaves_crop.save('src/assets/leaves_top.png')

# The cards are in the bottom half. Let's say from y=800 to 1536. (Height = 736)
# There are 6 cards. Looking at the aspect ratio of the 3rd image, the cards are roughly square.
# It's a 2 columns x 3 rows grid, or 3 columns x 2 rows grid.
# Assuming 3 cols x 2 rows: width = 1024/3 = 341, height = 736/2 = 368
# Let's just save the whole bottom half as a single image for now, and also try to crop 6 pieces.
cards_full = img.crop((0, 800, 1024, 1536))
cards_full.save('src/assets/cards_full.png')

print("Leaves and cards extracted!")
