from rest_framework import viewsets, permissions
from .models import Game, Category, Media, PriceHistory, Profile, Activity
from .serializers import (
    GameSerializer, CategorySerializer, MediaSerializer,
    PriceHistorySerializer, ProfileSerializer, ActivitySerializer
)

class GameViewSet(viewsets.ModelViewSet):
    queryset = Game.objects.all().prefetch_related('categories', 'media', 'price_history')
    serializer_with_media = GameSerializer
    serializer_class = GameSerializer
    permission_classes = [permissions.AllowAny]

class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]

class MediaViewSet(viewsets.ModelViewSet):
    queryset = Media.objects.all()
    serializer_class = MediaSerializer
    permission_classes = [permissions.AllowAny]

class PriceHistoryViewSet(viewsets.ModelViewSet):
    queryset = PriceHistory.objects.all()
    serializer_class = PriceHistorySerializer
    permission_classes = [permissions.AllowAny]

class ActivityViewSet(viewsets.ModelViewSet):
    queryset = Activity.objects.all().order_by('-timestamp')
    serializer_class = ActivitySerializer
    permission_classes = [permissions.AllowAny]
