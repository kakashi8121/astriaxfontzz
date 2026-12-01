import os
from PIL import Image, ImageDraw, ImageFilter

def create_icon():
    size = 512
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # Draw rounded squircle base
    pad = 20
    rect = [pad, pad, size - pad, size - pad]
    radius = 110

    # Base dark gradient simulation
    for i in range(pad, size - pad):
        ratio = (i - pad) / (size - pad * 2)
        r = int(10 + ratio * 4)
        g = int(12 + ratio * 8)
        b = int(22 + ratio * 16)
        # Draw background base
    draw.rounded_rectangle(rect, radius=radius, fill=(12, 16, 28, 255), outline=(0, 242, 254, 180), width=4)

    # Draw cyber geometric decorative elements
    draw.ellipse([80, 80, size - 80, size - 80], outline=(157, 78, 221, 60), width=2)
    draw.ellipse([120, 120, size - 120, size - 120], outline=(0, 242, 254, 70), width=2)

    # Stylized 'A' vertices
    # Apex at (256, 120), Bottom-left at (150, 390), Bottom-right at (362, 390)
    # Crossbar at y = 290
    apex = (256, 120)
    left_leg_outer = (145, 390)
    left_leg_inner = (195, 390)
    right_leg_outer = (367, 390)
    right_leg_inner = (317, 390)
    cross_y1 = 280
    cross_y2 = 310

    # Draw outer glow
    glow_img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    glow_draw = ImageDraw.Draw(glow_img)

    # Main A polygon
    a_poly = [
        (256, 115),
        (370, 395),
        (315, 395),
        (292, 325),
        (220, 325),
        (197, 395),
        (142, 395)
    ]
    glow_draw.polygon(a_poly, fill=(0, 242, 254, 180))
    glow_img = glow_img.filter(ImageFilter.GaussianBlur(radius=15))
    img.paste(glow_img, (0, 0), glow_img)

    # Draw solid A with gradient-like lines
    draw.polygon(a_poly, fill=(10, 20, 35, 255))

    # Draw gradient strokes for A
    # Left stroke
    draw.line([(256, 115), (142, 395)], fill=(0, 242, 254, 255), width=28)
    # Right stroke
    draw.line([(256, 115), (370, 395)], fill=(157, 78, 221, 255), width=28)
    # Crossbar
    draw.line([(190, 295), (322, 295)], fill=(0, 242, 254, 255), width=20)
    # Apex diamond
    draw.polygon([(256, 95), (270, 115), (256, 135), (242, 115)], fill=(255, 255, 255, 255))

    # Inner triangle hole
    draw.polygon([(256, 165), (292, 260), (220, 260)], fill=(12, 16, 28, 255))

    # Sparkle at apex
    draw.ellipse([252, 111, 260, 119], fill=(255, 255, 255, 255))

    out_dir = os.path.dirname(__file__)
    png_path = os.path.join(out_dir, 'icon.png')
    ico_path = os.path.join(out_dir, 'icon.ico')

    img.save(png_path, format='PNG')
    print(f"Saved {png_path}")

    # Generate multi-size ICO
    icon_sizes = [(256, 256), (128, 128), (64, 64), (48, 48), (32, 32), (16, 16)]
    img.save(ico_path, format='ICO', sizes=icon_sizes)
    print(f"Saved {ico_path}")

if __name__ == '__main__':
    create_icon()
