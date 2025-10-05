from rest_framework import serializers
from .models import User  # Make sure this matches your actual model name

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = '__all__'