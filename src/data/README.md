# Plant Data Management

## Adding New Plants

All plant data is stored in `plants.json`. To add a new plant, follow this structure:

```json
{
  "id": "31",
  "name": "Plant Name in English",
  "hindi": "Plant Name in Hindi",
  "scientificName": "Scientific Name",
  "image": "https://picsum.photos/seed/plantname/400/300",
  "doshas": ["Vata", "Pitta", "Kapha"],
  "benefits": ["Benefit 1", "Benefit 2", "Benefit 3"],
  "rating": 4.5,
  "category": "Herbs|Roots|Fruits|Seeds|Bark|Flowers",
  "difficulty": "Easy|Medium|Hard",
  "season": ["Summer", "Winter", "Monsoon", "Spring", "All Seasons"],
  "description": "Detailed description of the plant and its properties",
  "uses": [
    "Primary use case 1",
    "Primary use case 2",
    "Primary use case 3",
    "Primary use case 4",
    "Primary use case 5"
  ],
  "dosage": "Recommended dosage information",
  "precautions": "Safety precautions and contraindications",
  "growingTips": "Growing conditions and requirements",
  "harvestTime": "When to harvest the plant"
}
```

## Field Descriptions

- **id**: Unique identifier (string, increment from last plant)
- **name**: Common English name
- **hindi**: Hindi/Devanagari name
- **scientificName**: Latin botanical name
- **image**: URL to plant image (use picsum or real image URL)
- **doshas**: Array of doshas it balances (Vata, Pitta, Kapha)
- **benefits**: Array of 2-3 primary health benefits
- **rating**: Rating out of 5 (decimal allowed)
- **category**: Herbs, Roots, Fruits, Seeds, Bark, or Flowers
- **difficulty**: Growing difficulty - Easy, Medium, or Hard
- **season**: Array of growing/harvest seasons
- **description**: 2-3 sentences about the plant
- **uses**: Array of 5+ specific use cases
- **dosage**: How much and how often to take
- **precautions**: Warnings and contraindications
- **growingTips**: Climate, soil, water requirements
- **harvestTime**: Timeframe for harvest after planting

## Categories

- **Herbs**: Leafy medicinal plants
- **Roots**: Underground parts (tubers, rhizomes)
- **Fruits**: Fruit-bearing plants
- **Seeds**: Seed-based remedies
- **Bark**: Bark/wood-based medicines
- **Flowers**: Flower-based remedies

## Common Benefits

Immunity, Stress, Digestion, Sleep, Energy, Memory, Focus, Respiratory, Skin, Hair, Heart Health, Blood Pressure, Cholesterol, Anti-inflammatory, Detox, Brain Health, Weight Loss, Women's Health, etc.

## Example Addition

To add a new plant, simply add a new object to the `plants.json` array with all required fields filled in. The app will automatically display it in the discover screen.
