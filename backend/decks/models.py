from django.db import models


def deck_upload_path(instance, filename):
    return f'decks/{filename}'


class Deck(models.Model):
    title = models.CharField(max_length=255)
    file = models.FileField(upload_to=deck_upload_path)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-uploaded_at']

    def __str__(self):
        return self.title
