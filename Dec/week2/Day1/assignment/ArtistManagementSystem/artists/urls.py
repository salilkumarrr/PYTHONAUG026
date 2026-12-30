from django.urls import path
from . import views


urlpatterns = [
    path('create/', views.create_artist, name='create_artist'),

    path('get/', views.artist_list, name='artist_list'),

    path('update/<int:artist_id>/', views.update_artist, name='update_artist'),

    path('delete/<int:artist_id>/', views.delete_artist, name='delete_artist'),
]