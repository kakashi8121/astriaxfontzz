import os
from PIL import Image

def generate_icons():
    src_path = r'C:/Users/sriha/.gemini/antigravity/brain/37ca3919-c142-4fa7-a396-e15be1f9b8de/.user_uploaded/media_1794907500661_00b7939f.webp'
    dest_dir = r'Z:/astriaxfontzz/assets/branding'
    public_dir = r'Z:/astriaxfontzz/public'
    renderer_dir = r'Z:/astriaxfontzz/dist/renderer'
    os.makedirs(dest_dir, exist_ok=True)
    os.makedirs(public_dir, exist_ok=True)
    if os.path.exists(renderer_dir):
        os.makedirs(renderer_dir, exist_ok=True)

    # Open original Astria image
    img = Image.open(src_path).convert('RGBA')

    # Target high-res 512x512
    img_512 = img.resize((512, 512), Image.Resampling.LANCZOS)

    # Save PNG versions
    for d in [dest_dir, public_dir, renderer_dir]:
        if os.path.exists(d):
            p1 = os.path.join(d, 'icon.png')
            p2 = os.path.join(d, 'profile.png')
            img_512.save(p1, format='PNG')
            img.save(p2, format='PNG')
            print(f"Saved {p1}")

    # Generate complete multi-resolution ICO for Windows
    ico_path = os.path.join(dest_dir, 'icon.ico')
    icon_sizes = [(256, 256), (128, 128), (64, 64), (48, 48), (32, 32), (16, 16)]
    img_512.save(ico_path, format='ICO', sizes=icon_sizes)
    print(f"Saved {ico_path}")

    # Also copy to public
    ico_public = os.path.join(public_dir, 'icon.ico')
    img_512.save(ico_public, format='ICO', sizes=icon_sizes)

if __name__ == '__main__':
    generate_icons()
