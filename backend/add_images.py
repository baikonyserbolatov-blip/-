import os
import django
from django.core.files.base import ContentFile
from PIL import Image
import io

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from api.models import Game, Media

def create_dummy_images():
    print("Creating dummy images...")
    for game in Game.objects.all():
        # Create a simple colored image
        img = Image.new('RGB', (800, 450), color=(random.randint(0,255), random.randint(0,255), random.randint(0,255)))
        f = io.BytesIO()
        img.save(f, format='JPEG')

        game.cover_image.save(f'{game.id}_cover.jpg', ContentFile(f.getvalue()))

        # Add some media images too
        for i in range(3):
            img_m = Image.new('RGB', (1920, 1080), color=(random.randint(0,255), random.randint(0,255), random.randint(0,255)))
            f_m = io.BytesIO()
            img_m.save(f_m, format='JPEG')
            m = Media.objects.create(game=game, is_image=True)
            m.file.save(f'{game.id}_media_{i}.jpg', ContentFile(f_m.getvalue()))

import random
if __name__ == '__main__':
    create_dummy_images()
