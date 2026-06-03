from django.db import models
from django.contrib.auth.models import User

class Category(models.Model):
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)

    def __str__(self):
        return self.name

class Game(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    developer = models.CharField(max_length=200)
    publisher = models.CharField(max_length=200)
    release_date = models.DateField()
    cover_image = models.ImageField(upload_to='covers/')
    categories = models.ManyToManyField(Category)
    is_active = models.BooleanField(default=True)

    # Types
    is_game = models.BooleanField(default=True)
    is_soundtrack = models.BooleanField(default=False)
    is_artbook = models.BooleanField(default=False)

    def __str__(self):
        return self.title

class Media(models.Model):
    game = models.ForeignKey(Game, related_name='media', on_delete=models.CASCADE)
    file = models.FileField(upload_to='game_media/')
    is_video = models.BooleanField(default=False)
    is_image = models.BooleanField(default=True)

    def __str__(self):
        return f"Media for {self.game.title}"

class PriceHistory(models.Model):
    game = models.ForeignKey(Game, related_name='price_history', on_delete=models.CASCADE)
    discount_price = models.DecimalField(max_digits=10, decimal_places=2)
    start_date = models.DateTimeField()
    end_date = models.DateTimeField()
    label = models.CharField(max_length=100, default="Flash Sale")

    def __str__(self):
        return f"{self.label} for {self.game.title}"

class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    avatar = models.ImageField(upload_to='avatars/', null=True, blank=True)
    bio = models.TextField(blank=True)

    def __str__(self):
        return self.user.username

class Friendship(models.Model):
    user = models.ForeignKey(User, related_name='friends', on_delete=models.CASCADE)
    friend = models.ForeignKey(User, related_name='friend_of', on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'friend')

class Activity(models.Model):
    user = models.ForeignKey(User, related_name='activities', on_delete=models.CASCADE)
    game = models.ForeignKey(Game, on_delete=models.CASCADE, null=True, blank=True)
    action = models.CharField(max_length=255) # e.g., "purchased", "is playing", "added to wishlist"
    timestamp = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} {self.action}"
