import requests
 
BASE_URL = "https://rickandmortyapi.com/api"

#funcion para el GET con esos filtros
def fetch_characters(page=1, name=None, status=None, species=None, gender=None):
    params = {"page": page}
    if name:    params["name"] = name
    if status:  params["status"] = status
    if species: params["species"] = species
    if gender: params["gender"] = gender
    response = requests.get(f"{BASE_URL}/character", params=params)
    return response.json(), response.status_code