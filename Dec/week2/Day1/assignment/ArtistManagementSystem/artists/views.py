from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .models import Artist
from .serializers import ArtistSerializer


@api_view(['POST'])
def create_artist(request):

    serializer = ArtistSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(['GET'])
def artist_list(request):

    artists = Artist.objects.all()
    serializer = ArtistSerializer(artists, many=True)

    return Response(serializer.data)


@api_view(['PUT'])
def update_artist(request, artist_id):

    try:
        artist = Artist.objects.get(id=artist_id)

    except Artist.DoesNotExist:
        return Response(
            {"error": "Artist does not exist"},
            status=status.HTTP_404_NOT_FOUND
        )

    serializer = ArtistSerializer(
        artist,
        data=request.data,
        partial=True
    )

    if serializer.is_valid():
        serializer.save()

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(['DELETE'])
def delete_artist(request, artist_id):

    try:
        artist = Artist.objects.get(id=artist_id)

    except Artist.DoesNotExist:
        return Response(
            {"error": "Artist does not exist"},
            status=status.HTTP_404_NOT_FOUND
        )

    artist.delete()

    return Response(
        {"message": "Artist deleted successfully"},
        status=status.HTTP_200_OK
    )