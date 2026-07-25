from rest_framework import serializers

from .models import Deck


class DeckSerializer(serializers.ModelSerializer):
    class Meta:
        model = Deck
        fields = ['id', 'title', 'file', 'uploaded_at']
        read_only_fields = ['id', 'uploaded_at']
        extra_kwargs = {'title': {'required': False}}

    def validate_file(self, value):
        if not value.name.lower().endswith('.html'):
            raise serializers.ValidationError('Only .html files are allowed.')
        return value
