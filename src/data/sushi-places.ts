export interface SushiPlace {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  rating: number;
  priceRange: string;
  description: string;
  phone?: string;
}

export const sushiPlaces: SushiPlace[] = [
  {
    id: "1",
    name: "Omakase",
    address: "665 Townsend St, San Francisco, CA 94103",
    latitude: 37.7706,
    longitude: -122.4031,
    rating: 4.8,
    priceRange: "$$$$",
    description: "Intimate omakase experience with exceptional sushi craftsmanship",
    phone: "(415) 865-0633"
  },
  {
    id: "2",
    name: "Akiko's Restaurant",
    address: "431 Bush St, San Francisco, CA 94108",
    latitude: 37.7900,
    longitude: -122.4042,
    rating: 4.6,
    priceRange: "$$$",
    description: "Traditional Japanese sushi bar in the heart of downtown",
    phone: "(415) 397-3218"
  },
  {
    id: "3",
    name: "Sushi Yoshizumi",
    address: "2909 Webster St, San Francisco, CA 94123",
    latitude: 37.7984,
    longitude: -122.4322,
    rating: 4.7,
    priceRange: "$$$$",
    description: "Authentic Edomae-style sushi with seasonal ingredients",
    phone: "(415) 655-9924"
  },
  {
    id: "4",
    name: "Sushi Zone",
    address: "1815 Market St, San Francisco, CA 94103",
    latitude: 37.7714,
    longitude: -122.4210,
    rating: 4.4,
    priceRange: "$$",
    description: "Fresh and affordable sushi in the Castro district",
    phone: "(415) 621-1114"
  },
  {
    id: "5",
    name: "Ichi Sushi + Ni Bar",
    address: "3282 Mission St, San Francisco, CA 94110",
    latitude: 37.7447,
    longitude: -122.4211,
    rating: 4.5,
    priceRange: "$$$",
    description: "Modern sushi bar with creative rolls and sake selection",
    phone: "(415) 525-4750"
  },
  {
    id: "6",
    name: "Kabuki Sushi",
    address: "5116 Geary Blvd, San Francisco, CA 94118",
    latitude: 37.7803,
    longitude: -122.4698,
    rating: 4.3,
    priceRange: "$$",
    description: "Family-owned sushi restaurant serving the Richmond district",
    phone: "(415) 752-5652"
  },
  {
    id: "7",
    name: "Sushi Ran",
    address: "107 Caledonia St, Sausalito, CA 94965",
    latitude: 37.8590,
    longitude: -122.4852,
    rating: 4.6,
    priceRange: "$$$",
    description: "Award-winning sushi restaurant just across the Golden Gate",
    phone: "(415) 332-3620"
  },
  {
    id: "8",
    name: "Domo Sushi",
    address: "511 Laguna Honda Blvd, San Francisco, CA 94116",
    latitude: 37.7410,
    longitude: -122.4531,
    rating: 4.2,
    priceRange: "$$",
    description: "Neighborhood gem with fresh fish and friendly service",
    phone: "(415) 566-3166"
  }
];

// San Francisco coordinates for map center
export const SF_CENTER = {
  latitude: 37.7749,
  longitude: -122.4194,
  latitudeDelta: 0.1,
  longitudeDelta: 0.1,
};