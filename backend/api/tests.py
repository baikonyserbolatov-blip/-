from django.test import TestCase
from rest_framework.test import APIClient
from .models import Game

class GameAPITest(TestCase):
    def setUp(self):
        self.client = APIClient()
        Game.objects.create(
            title="Test Game",
            description="Test Desc",
            price=50,
            developer="Dev",
            publisher="Pub",
            release_date="2023-01-01"
        )

    def test_get_games(self):
        response = self.client.get('/api/games/')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['title'], "Test Game")
