// Coordinates become a "City, ST" or ZIP for marketForPlace.
// The Google key is the same public browser key already used by the address
// field. It is never a server secret. If that key is missing or Geocoding
// fails, OpenStreetMap Nominatim resolves the city with no key.

type NominatimAddress = {
  city?: string
  town?: string
  village?: string
  hamlet?: string
  municipality?: string
  state?: string
  postcode?: string
  'ISO3166-2-lvl4'?: string
}

function mapsKeyConfigured(): boolean {
  const key = import.meta.env.VITE_GOOGLE_MAPS_API_KEY
  return typeof key === 'string' && key.trim().length > 0 && !key.includes('%')
}

function component(parts: google.maps.GeocoderAddressComponent[], type: string) {
  return parts.find((part) => part.types.includes(type))
}

function placeFromGoogle(parts: google.maps.GeocoderAddressComponent[]): string | null {
  const city =
    component(parts, 'locality') ??
    component(parts, 'postal_town') ??
    component(parts, 'sublocality') ??
    component(parts, 'neighborhood') ??
    component(parts, 'administrative_area_level_2')
  const state = component(parts, 'administrative_area_level_1')
  const zip = component(parts, 'postal_code')
  const stateCode = state?.short_name
  if (city && stateCode && stateCode.length <= 3) return `${city.long_name}, ${stateCode}`
  if (city) return city.long_name
  if (zip) return zip.long_name
  return null
}

async function googlePlaceName(latitude: number, longitude: number): Promise<string | null> {
  if (typeof google === 'undefined' || !google.maps?.importLibrary) return null
  try {
    const { Geocoder } = (await google.maps.importLibrary('geocoding')) as google.maps.GeocodingLibrary
    const geocoder = new Geocoder()
    const { results } = await geocoder.geocode({ location: { lat: latitude, lng: longitude } })
    for (const result of results) {
      const place = placeFromGoogle(result.address_components ?? [])
      if (place) return place
    }
    return null
  } catch {
    return null
  }
}

function placeFromNominatim(address: NominatimAddress | undefined): string | null {
  if (!address) return null
  const city = address.city || address.town || address.village || address.hamlet || address.municipality
  const iso = address['ISO3166-2-lvl4']
  const stateCode = iso?.includes('-') ? iso.split('-').pop() : null
  if (city && stateCode) return `${city}, ${stateCode}`
  if (city && address.state) return `${city}, ${address.state}`
  if (address.postcode) return address.postcode
  if (city) return city
  return null
}

async function nominatimPlaceName(latitude: number, longitude: number): Promise<string> {
  const url = new URL('https://nominatim.openstreetmap.org/reverse')
  url.searchParams.set('format', 'jsonv2')
  url.searchParams.set('lat', String(latitude))
  url.searchParams.set('lon', String(longitude))
  url.searchParams.set('addressdetails', '1')
  const response = await fetch(url, { headers: { Accept: 'application/json' } })
  if (!response.ok) throw new Error('reverse geocode failed')
  const body = (await response.json()) as { address?: NominatimAddress }
  const place = placeFromNominatim(body.address)
  if (!place) throw new Error('no place')
  return place
}

export async function placeFromCoordinates(latitude: number, longitude: number): Promise<string> {
  if (mapsKeyConfigured()) {
    const googlePlace = await googlePlaceName(latitude, longitude)
    if (googlePlace) return googlePlace
  }
  return nominatimPlaceName(latitude, longitude)
}
