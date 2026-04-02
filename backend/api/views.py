from rest_framework.decorators import api_view
from rest_framework.response import Response

from . import services

@api_view(['GET'])

def character_list(request):
    """
    GET /api/characters/
    Query params: page, name, status (alive|dead|unknown), species
    """
    page    = request.query_params.get('page', 1)
    name    = request.query_params.get('name')
    status  = request.query_params.get('status')
    species = request.query_params.get('species')
    gender  = request.query_params.get('gender')

    data, status_code = services.fetch_characters(page, name, status, species, gender)
    return Response(data, status=status_code)