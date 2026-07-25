from pathlib import Path

from django.conf import settings
from django.views.decorators.clickjacking import xframe_options_exempt
from django.views.static import serve
from rest_framework import viewsets

from .models import Deck
from .serializers import DeckSerializer


@xframe_options_exempt
def serve_deck_media(request, path):
    return serve(request, path, document_root=settings.MEDIA_ROOT / 'decks')


class DeckViewSet(viewsets.ModelViewSet):
    queryset = Deck.objects.all()
    serializer_class = DeckSerializer

    def perform_create(self, serializer):
        title = serializer.validated_data.get('title')
        if not title:
            title = Path(serializer.validated_data['file'].name).stem
        serializer.save(title=title)
