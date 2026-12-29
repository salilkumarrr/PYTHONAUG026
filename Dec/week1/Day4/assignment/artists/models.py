
from django.db import models


class Artist(models.Model):
    artist_name = models.CharField(max_length=100)
    email = models.EmailField()
    category = models.CharField(max_length=100)
    is_available = models.BooleanField(default=True)
    hourly_rate = models.DecimalField(max_digits=10, decimal_places=2)
    experience = models.IntegerField()
    rating = models.DecimalField(max_digits=3, decimal_places=1)

    def __str__(self):
        return self.artist_name
