"""
Noorha Transport - Location Research Script
Research tourist places, attractions, and travel info for Eastern Province locations
"""

import json
from datetime import datetime

# Locations to research
locations = [
    "Dammam",
    "Al Khobar", 
    "Jubail",
    "Bahrain",
    "Riyadh",
    "Al-Ahsa",
    "Dhahran"
]

# Research data for each location
location_data = {
    "Dammam": {
        "city_name": "Dammam",
        "arabic_name": "الدمام",
        "country": "Saudi Arabia",
        "region": "Eastern Province",
        "population": "1.2 million",
        "description": "Dammam is the capital of the Eastern Province and the sixth most populous city in Saudi Arabia. It is a major commercial hub and the center of Saudi Arabia's oil industry.",
        "airport": {
            "name": "King Fahd International Airport (DMM)",
            "distance_from_city": "35 km",
            "travel_time": "30-40 minutes"
        },
        "popular_places": [
            {
                "name": "Corniche Dammam",
                "type": "Waterfront",
                "description": "Beautiful seaside promenade with parks, restaurants, and family entertainment"
            },
            {
                "name": "King Fahd Park",
                "type": "Park",
                "description": "One of the largest parks in the Gulf region with lakes, gardens, and amusement rides"
            },
            {
                "name": "Dammam Regional Museum",
                "type": "Museum",
                "description": "Showcases archaeological artifacts and Saudi history"
            },
            {
                "name": "Marjan Island",
                "type": "Beach",
                "description": "Popular beach destination with resorts and water activities"
            },
            {
                "name": "Al Shatea Mall",
                "type": "Shopping",
                "description": "Major shopping center with international brands"
            }
        ],
        "business_areas": [
            "Al Tubayshi",
            "Al Faisaliyah",
            "Al Mazruiyah",
            "City Center"
        ],
        "hotels": [
            "Sheraton Dammam Hotel",
            "Boudl Dammam",
            "Park Inn by Radisson",
            "Golden Tulip Corniche"
        ],
        "distances": {
            "to_khobar": {"km": 25, "time": "25-30 min"},
            "to_bahrain": {"km": 90, "time": "1.5-2 hours"},
            "to_riyadh": {"km": 400, "time": "4-4.5 hours"},
            "to_jubail": {"km": 85, "time": "1-1.5 hours"}
        }
    },
    
    "Al Khobar": {
        "city_name": "Al Khobar",
        "arabic_name": "الخبر",
        "country": "Saudi Arabia",
        "region": "Eastern Province",
        "population": "500,000",
        "description": "Al Khobar is a modern coastal city known for its proximity to Bahrain via King Fahd Causeway. It's popular with expats and offers a vibrant dining and shopping scene.",
        "airport": {
            "name": "King Fahd International Airport (DMM)",
            "distance_from_city": "45 km",
            "travel_time": "40-50 minutes"
        },
        "popular_places": [
            {
                "name": "King Fahd Causeway",
                "type": "Landmark",
                "description": "25km bridge connecting Saudi Arabia to Bahrain"
            },
            {
                "name": "Khobar Corniche",
                "type": "Waterfront",
                "description": "Beautiful waterfront with restaurants and sea views"
            },
            {
                "name": "Al Rashid Mall",
                "type": "Shopping",
                "description": "One of the largest malls in the Eastern Province"
            },
            {
                "name": "Half Moon Bay",
                "type": "Beach",
                "description": "Popular beach destination for camping and water sports"
            },
            {
                "name": "Scitech Technology Center",
                "type": "Museum",
                "description": "Interactive science and technology museum"
            }
        ],
        "business_areas": [
            "Al Khobar North",
            "Thuqbah",
            "Al Yarmouk",
            "Corniche Area"
        ],
        "hotels": [
            "Sofitel Al Khobar",
            "Le Meridien Al Khobar",
            "Movenpick Hotel",
            "Holiday Inn Al Khobar"
        ],
        "distances": {
            "to_dammam": {"km": 25, "time": "25-30 min"},
            "to_bahrain": {"km": 55, "time": "1-1.5 hours"},
            "to_riyadh": {"km": 420, "time": "4-4.5 hours"},
            "to_jubail": {"km": 100, "time": "1.5 hours"}
        }
    },
    
    "Jubail": {
        "city_name": "Jubail",
        "arabic_name": "الجبيل",
        "country": "Saudi Arabia",
        "region": "Eastern Province",
        "population": "400,000",
        "description": "Jubail is one of the world's largest industrial cities, home to major petrochemical and manufacturing facilities. It consists of Jubail Industrial City and Jubail Old Town.",
        "airport": {
            "name": "King Fahd International Airport (DMM)",
            "distance_from_city": "95 km",
            "travel_time": "1-1.5 hours"
        },
        "popular_places": [
            {
                "name": "Jubail Corniche",
                "type": "Waterfront",
                "description": "Scenic waterfront with parks and playgrounds"
            },
            {
                "name": "Fanateer Beach",
                "type": "Beach",
                "description": "Popular beach for families with facilities"
            },
            {
                "name": "Jubail Mangrove Forest",
                "type": "Nature",
                "description": "Protected natural area with unique ecosystem"
            },
            {
                "name": "Royal Commission Visitor Center",
                "type": "Museum",
                "description": "Learn about Jubail's industrial development"
            }
        ],
        "business_areas": [
            "Jubail Industrial City",
            "Royal Commission Area",
            "Fanateer",
            "Downtown Jubail"
        ],
        "hotels": [
            "Holiday Inn Jubail",
            "Intercontinental Jubail",
            "Radisson Blu Jubail"
        ],
        "distances": {
            "to_dammam": {"km": 85, "time": "1-1.5 hours"},
            "to_bahrain": {"km": 170, "time": "2.5-3 hours"},
            "to_riyadh": {"km": 450, "time": "4.5-5 hours"},
            "to_khobar": {"km": 100, "time": "1.5 hours"}
        }
    },
    
    "Bahrain": {
        "city_name": "Bahrain (Manama)",
        "arabic_name": "البحرين",
        "country": "Bahrain",
        "region": "Capital Governorate",
        "population": "1.5 million",
        "description": "Bahrain is an island nation connected to Saudi Arabia via King Fahd Causeway. Known for its modern architecture, ancient heritage, and vibrant nightlife.",
        "airport": {
            "name": "Bahrain International Airport (BAH)",
            "distance_from_city": "7 km",
            "travel_time": "15-20 minutes"
        },
        "popular_places": [
            {
                "name": "Bahrain World Trade Center",
                "type": "Landmark",
                "description": "Iconic twin towers with wind turbines"
            },
            {
                "name": "Bahrain National Museum",
                "type": "Museum",
                "description": "Showcases 6,000 years of Bahraini history"
            },
            {
                "name": "Al Fateh Grand Mosque",
                "type": "Religious",
                "description": "One of the largest mosques in the world"
            },
            {
                "name": "The Avenues Bahrain",
                "type": "Shopping",
                "description": "Premium shopping mall with international brands"
            },
            {
                "name": "Bahrain International Circuit",
                "type": "Sports",
                "description": "Home of Formula 1 Bahrain Grand Prix"
            }
        ],
        "business_areas": [
            "Diplomatic Area",
            "Seef District",
            "Juffair",
            "Adliya"
        ],
        "hotels": [
            "Four Seasons Bahrain",
            "The Ritz-Carlton Bahrain",
            "Gulf Hotel Bahrain",
            "Crowne Plaza Bahrain"
        ],
        "distances": {
            "to_dammam": {"km": 90, "time": "1.5-2 hours"},
            "to_khobar": {"km": 55, "time": "1-1.5 hours"},
            "to_jubail": {"km": 170, "time": "2.5-3 hours"}
        },
        "causeway_info": {
            "toll": "SAR 25 (car)",
            "operating_hours": "24/7",
            "peak_times": ["Thursday evening", "Friday afternoon", "Public holidays"]
        }
    },
    
    "Riyadh": {
        "city_name": "Riyadh",
        "arabic_name": "الرياض",
        "country": "Saudi Arabia",
        "region": "Riyadh Province",
        "population": "7.5 million",
        "description": "Riyadh is the capital and largest city of Saudi Arabia. It's the political and administrative center with modern skyscrapers, shopping malls, and historical sites.",
        "airport": {
            "name": "King Khalid International Airport (RUH)",
            "distance_from_city": "35 km",
            "travel_time": "30-45 minutes"
        },
        "popular_places": [
            {
                "name": "Kingdom Centre Tower",
                "type": "Landmark",
                "description": "Iconic skyscraper with sky bridge observation deck"
            },
            {
                "name": "Al Masmak Fortress",
                "type": "Historical",
                "description": "Historic fort where modern Saudi Arabia began"
            },
            {
                "name": "National Museum",
                "type": "Museum",
                "description": "Comprehensive museum of Saudi history and culture"
            },
            {
                "name": "Boulevard Riyadh City",
                "type": "Entertainment",
                "description": "Massive entertainment destination with events and restaurants"
            },
            {
                "name": "Diriyah",
                "type": "Historical",
                "description": "UNESCO World Heritage Site, birthplace of Saudi Arabia"
            }
        ],
        "business_areas": [
            "King Abdullah Financial District",
            "Olaya District",
            "Al Malaz",
            "DQ (Digital Quarter)"
        ],
        "hotels": [
            "Four Seasons Riyadh",
            "Ritz-Carlton Riyadh",
            "Marriott Riyadh",
            "Hyatt Regency Riyadh"
        ],
        "distances": {
            "to_dammam": {"km": 400, "time": "4-4.5 hours"},
            "to_khobar": {"km": 420, "time": "4-4.5 hours"},
            "to_jubail": {"km": 450, "time": "4.5-5 hours"}
        }
    },
    
    "Dhahran": {
        "city_name": "Dhahran",
        "arabic_name": "الظهران",
        "country": "Saudi Arabia",
        "region": "Eastern Province",
        "population": "150,000",
        "description": "Dhahran is home to Saudi Aramco headquarters and King Fahd University of Petroleum and Minerals. It's a major hub for the oil industry.",
        "popular_places": [
            {
                "name": "Al Midra Tower",
                "type": "Landmark",
                "description": "Saudi Aramco's iconic headquarters building"
            },
            {
                "name": "Ithra (King Abdulaziz Center)",
                "type": "Cultural",
                "description": "World-class cultural center with museum, library, and theater"
            },
            {
                "name": "KFUPM",
                "type": "University",
                "description": "Leading technical university in the Middle East"
            },
            {
                "name": "Aramco Exhibit",
                "type": "Museum",
                "description": "History of oil discovery in Saudi Arabia"
            }
        ],
        "aramco_gates": [
            "Dhahran Gate",
            "Khobar Gate", 
            "Dammam Gate"
        ],
        "distances": {
            "to_dammam": {"km": 15, "time": "15-20 min"},
            "to_khobar": {"km": 10, "time": "10-15 min"},
            "to_airport": {"km": 30, "time": "25-30 min"}
        }
    }
}

# Save to JSON file
output_file = "location_research_data.json"
with open(output_file, 'w', encoding='utf-8') as f:
    json.dump(location_data, f, indent=2, ensure_ascii=False)

print(f"✅ Research data saved to {output_file}")
print(f"\n📊 Locations researched: {len(location_data)}")

# Print summary
print("\n" + "="*50)
print("LOCATION RESEARCH SUMMARY")
print("="*50)

for city, data in location_data.items():
    print(f"\n🏙️ {city} ({data.get('arabic_name', '')})")
    print(f"   Population: {data.get('population', 'N/A')}")
    print(f"   Popular Places: {len(data.get('popular_places', []))}")
    if 'distances' in data:
        print(f"   Distances defined: {len(data['distances'])}")
