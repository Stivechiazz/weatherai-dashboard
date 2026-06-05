>WeatherAI Dashboard

A modern weather analytics dashboard built with Next.js 15 (App Router) and TypeScript. The application integrates with the WeatherAI API to provide current weather conditions, forecasts, AI-generated weather summaries, and API usage statistics.

>Features
Location Detection
Automatically detects the user's location using the WeatherAI Geo endpoint.
Displays weather information without requiring manual coordinate entry.

City Search
Search for cities such as Nairobi, Mombasa, or London.
Uses geocoding to convert city names into coordinates for weather retrieval.

Weather Dashboard
Current temperature, humidity, and wind speed.

Multi-day forecast display.
Responsive card-based interface.

AI Weather Summary
Displays AI-generated weather insights from the WeatherAI API.
Provides a concise explanation of expected weather conditions.

API Usage Monitoring
Displays WeatherAI API consumption statistics.
Useful for monitoring request quotas and usage limits.


>Tech stack
Next.js 15 (App Router)
TypeScript
Tailwind CSS
WeatherAI API
OpenStreetMap Nominatim API

Setup
1. Install Dependencies
npm install
2. Configure Environment Variables

Create a .env.local file:

WEATHER_AI_API_KEY=your_api_key
3. Run the Development Server
npm run dev

Open:

http://localhost:3000

Future Improvements
Weather trend charts
Favorite locations
Dark mode support
Weather alerts
Historical weather comparisons

steve dev