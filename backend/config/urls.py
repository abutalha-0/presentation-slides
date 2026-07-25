from django.contrib import admin
from django.urls import include, path, re_path

from decks.views import serve_deck_media

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('decks.urls')),
    re_path(r'^media/decks/(?P<path>.*)$', serve_deck_media),
]
