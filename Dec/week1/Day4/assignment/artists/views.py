
from rest_framework.pagination import PageNumberPagination
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.db.models import Q
from .models import Artist
from .serializers import ArtistSerializer


class ArtistPagination(PageNumberPagination):
    page_size = 10
    page_size_query_param = 'page_size'
    max_page_size = 100


@api_view(['GET'])
def artist_list(request):
    artists = Artist.objects.all()

    search = request.GET.get('search')

    if search:
        artists = artists.filter(
            Q(artist_name__icontains=search) |
            Q(email__icontains=search) |
            Q(category__icontains=search)
        )

    category = request.GET.get('category')

    if category:
        artists = artists.filter(category__iexact=category)

    availability = request.GET.get('is_available')

    if availability is not None:
        if availability == 'true':
            artists = artists.filter(is_available=True)
        elif availability == 'false':
            artists = artists.filter(is_available=False)

    min_rate = request.GET.get('min_rate')
    max_rate = request.GET.get('max_rate')

    if min_rate:
        artists = artists.filter(hourly_rate__gte=min_rate)

    if max_rate:
        artists = artists.filter(hourly_rate__lte=max_rate)

    sort_by = request.GET.get('sort_by')
    order = request.GET.get('order', 'asc')

    allowed_fields = ['artist_name', 'hourly_rate', 'experience', 'rating']

    if sort_by in allowed_fields:
        if order == 'desc':
            sort_by = '-' + sort_by

        artists = artists.order_by(sort_by)

    paginator = ArtistPagination()
    page = paginator.paginate_queryset(artists, request)

    serializer = ArtistSerializer(page, many=True)

    return paginator.get_paginated_response(serializer.data)
