from rest_framework import serializers
from .models import Game, Category, Media, PriceHistory, Profile, Friendship, Activity
from django.contrib.auth.models import User

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'

class MediaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Media
        fields = '__all__'

class PriceHistorySerializer(serializers.ModelSerializer):
    class Meta:
        model = PriceHistory
        fields = '__all__'

class GameSerializer(serializers.ModelSerializer):
    categories = CategorySerializer(many=True, read_only=True)
    media = MediaSerializer(many=True, read_only=True)
    price_history = PriceHistorySerializer(many=True, read_only=True)
    current_discount = serializers.SerializerMethodField()

    class Meta:
        model = Game
        fields = '__all__'

    def get_current_discount(self, obj):
        # Simply return the latest discount for demo purposes
        return obj.price_history.order_by('-start_date').first().discount_price if obj.price_history.exists() else None

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'first_name', 'last_name']

class ProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    class Meta:
        model = Profile
        fields = '__all__'

class ActivitySerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    game = GameSerializer(read_only=True)
    class Meta:
        model = Activity
        fields = '__all__'
