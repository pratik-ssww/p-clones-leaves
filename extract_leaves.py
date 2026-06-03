from PIL import Image

def remove_white_bg(img):
    img = img.convert("RGBA")
    data = img.getdata()
    new_data = []
    for item in data:
        # If R, G, B are all > 230, it's a white/light-grey background pixel
        if item[0] > 230 and item[1] > 230 and item[2] > 230:
            new_data.append((255, 255, 255, 0))
        else:
            new_data.append(item)
    img.putdata(new_data)
    return img

img = Image.open('../ChatGPT Image Jun 3, 2026, 10_41_14 AM.png')

# The top half is 1024x768. Let's crop some distinct sections.
# Looking at the 1st image:
# 1. Top left: small green leaf cluster
# 2. Top center: large green leaf cluster
# 3. Middle center: brown leaf cluster
# 4. Middle right: large single greenish-brown leaf

# Approximate boxes (left, top, right, bottom)
box1 = (10, 10, 350, 350)     # Top-ish left
box2 = (300, 10, 600, 300)    # Top center
box3 = (350, 300, 650, 600)   # Middle brown leaves
box4 = (600, 300, 950, 600)   # Middle right leaf

crops = [
    img.crop(box1),
    img.crop(box2),
    img.crop(box3),
    img.crop(box4)
]

for i, crop in enumerate(crops):
    clean_leaf = remove_white_bg(crop)
    clean_leaf.save(f'src/assets/leaf_{i+1}.png')

print("Leaves extracted!")
