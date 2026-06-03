import os
import django
import random
from datetime import datetime, timedelta

# Set up Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.contrib.auth.models import User
from api.models import Game, Category, Media, PriceHistory, Activity

def seed_data():
    print("Seeding database...")

    # Create Categories
    categories = ['Action', 'RPG', 'Shooter', 'Open World', 'Strategy', 'Indie', 'Soundtrack', 'Artbook']
    cat_objs = []
    for cat in categories:
        obj, _ = Category.objects.get_or_create(name=cat, slug=cat.lower().replace(' ', '-'))
        cat_objs.append(obj)

    # Create dummy users
    users = []
    for name in ['Nikita', 'Artem', 'Vanya', 'Masha']:
        user, _ = User.objects.get_or_create(username=name)
        users.append(user)

    # Create Games & Content
    games_data = [
        {
            'title': 'CYBERPUNK 2077',
            'desc': 'An open-world, action-adventure story set in Night City, a megalopolis obsessed with power, glamour and body modification.',
            'price': 59.99,
            'is_game': True
        },
        {
            'title': 'ELDEN RING',
            'desc': 'Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between.',
            'price': 59.99,
            'is_game': True
        },
        {
            'title': 'DOOM ETERNAL',
            'desc': 'Hell’s armies have invaded Earth. Become the Slayer in an epic single-player campaign to conquer demons across dimensions and stop the final destruction of humanity.',
            'price': 39.99,
            'is_game': True
        },
        {
            'title': 'ELDEN RING - Original Soundtrack',
            'desc': 'The complete soundtrack of Elden Ring, featuring atmospheric and epic orchestral tracks.',
            'price': 9.99,
            'is_soundtrack': True,
            'is_game': False
        },
        {
            'title': 'The Art of Cyberpunk 2077',
            'desc': 'A stunning digital artbook exploring the concept art and designs of Night City.',
            'price': 14.99,
            'is_artbook': True,
            'is_game': False
        }
    ]

    for g_data in games_data:
        game, created = Game.objects.get_or_create(
            title=g_data['title'],
            defaults={
                'description': g_data['desc'],
                'price': g_data['price'],
                'developer': 'Xenon Devs',
                'publisher': 'Xenon Publishing',
                'release_date': '2023-01-01',
                'is_game': g_data.get('is_game', True),
                'is_soundtrack': g_data.get('is_soundtrack', False),
                'is_artbook': g_data.get('is_artbook', False),
            }
        )

        if created:
            # Add random categories
            game.categories.add(*random.sample(cat_objs, 2))

            # Add price history (Flash Sale) for some games
            if random.random() > 0.3:
                PriceHistory.objects.create(
                    game=game,
                    discount_price=game.price * 0.7,
                    start_date=datetime.now(),
                    end_date=datetime.now() + timedelta(days=2),
                    label="Flash Sale"
                )

    # Create Activities
    all_games = Game.objects.all()
    actions = ['is playing', 'added to wishlist', 'purchased']
    for _ in range(10):
        Activity.objects.create(
            user=random.choice(users),
            game=random.choice(all_games),
            action=random.choice(actions)
        )

    print("Seeding complete!")

if __name__ == '__main__':
    seed_data()
