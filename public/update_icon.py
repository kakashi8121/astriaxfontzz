import os
from PIL import Image, ImageDraw

def process_icon():
    src_path = r'C:/Users/sriha/.gemini/antigravity/brain/37ca3919-c142-4fa7-a396-e15be1f9b8de/.user_uploaded/media_1794907500661_00b7939f.webp'
    dest_dir = r'Z:/astriaxfontzz/assets/branding'
    os.makedirs(dest_dir, exist_ok=True)

    img = Image.open(src_path).convert('RGBA')

    # Save original as profile.png
    profile_path = os.path.join(dest_dir, 'profile.png')
    img.save(profile_path, format='PNG')
    print(f"Saved {profile_path}")

    # Generate high-res 512x512 icon with subtle elegant squircle rounded corners
    target_size = 512
    resized = img.resize((target_size, target_size), Image.Resampling.LANCZOS)

    # Create rounded squircle mask for modern Windows desktop icon
    mask = Image.new('L', (target_size, target_size), 0)
    draw_mask = ImageDraw.Draw(mask)
    corner_radius = 80
    draw_mask.rounded_rectangle([0, 0, target_size, target_size], radius=corner_radius, fill=255)

    icon_img = Image.new('RGBA', (target_size, target_size), (0, 0, 0, 0))
    icon_img.paste(resized, (0, 0), mask)

    # Add a subtle thin border glow
    border_draw = ImageDraw.Draw(icon_img)
    border_draw.rounded_rectangle([0, 0, target_size - 1, target_size - 1], radius=corner_radius, outline=(255, 255, 255, 60), width=3)

    png_path = os.path.join(dest_dir, 'icon.png')
    icon_img.save(png_path, format='PNG')
    print(f"Saved {png_path}")

    # Generate multi-resolution ICO file
    ico_path = os.path.join(dest_dir, 'icon.ico')
    icon_sizes = [(256, 256), (128, 128), (64, 64), (48, 48), (32, 32), (16, 16)]
    icon_img.save(ico_path, format='ICO', sizes=icon_sizes)
    print(f"Saved {ico_path}")

if __name__ == '__main__':
    process_icon()
