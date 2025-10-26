# Food Composition Data

This directory contains detailed nutritional information for 542 key foods in India, based on direct measurements from the Indian Food Composition Tables 2017.

## Available Formats

### CSV Format (`index.csv`)
- Traditional CSV format with headers
- All 542 food entries with complete nutritional data
- Used by the TypeScript/JavaScript API

### JSON Format (`index.json`) ✨ NEW
- Easy-to-use JSON array format
- Contains all 542 food entries with complete nutritional data
- Perfect for modern web applications, data analysis, and integration
- File size: ~4.5 MB

## Data Structure

Each food entry contains:

### Basic Information
- `code`: Unique food code (e.g., "A001", "E053")
- `name`: Common English name
- `scie`: Scientific name
- `lang`: Names in local Indian languages
- `grup`: Food group (e.g., "Cereals and Millets", "Fruits")
- `regn`: Number of regions sampled
- `tags`: Dietary tags (e.g., "vegetarian", "veg")

### Nutritional Values
Over 400 nutritional components including:
- Macronutrients: energy, protein, fat, carbohydrates, fiber
- Vitamins: A, B-complex, C, D, E, K
- Minerals: calcium, iron, zinc, etc.
- Fatty acids: saturated, unsaturated, essential fatty acids
- Amino acids: all essential and non-essential amino acids
- Bioactive compounds: carotenoids, polyphenols, phytosterols
- Organic acids and many more

Each nutrient has two values:
- `{nutrient}`: Mean value
- `{nutrient}_e`: Standard error

## Usage Examples

### Using JSON in Node.js/Deno

```typescript
// Load the data
const foods = JSON.parse(
  await Deno.readTextFile("./compositions/index.json")
);

// Find a specific food by code
const mango = foods.find(f => f.code === "E053");
console.log(`${mango.name}: ${mango.enerc} kcal`);

// Filter by food group
const fruits = foods.filter(f => f.grup === "Fruits");
console.log(`Found ${fruits.length} fruits`);

// Find high-protein foods
const highProtein = foods
  .filter(f => f.protcnt > 20)
  .sort((a, b) => b.protcnt - a.protcnt);
```

### Using JSON in Browser

```javascript
fetch('./compositions/index.json')
  .then(response => response.json())
  .then(foods => {
    console.log(`Loaded ${foods.length} foods`);
    // Work with the data
  });
```

### Using CSV with the API

```typescript
import * as ifct2017 from "jsr:@nodef/ifct2017";

await ifct2017.loadCompositions();
const results = ifct2017.compositions('pineapple');
console.log(results);
```

## Generation

The JSON file is generated from the CSV file using the `generate-json.ts` script:

```bash
deno run --allow-read --allow-write generate-json.ts
```

## More Information

For complete documentation and API reference, see the [main README](../README.md).

For detailed examples of using the JSON data, see [example-json-usage.ts](../example-json-usage.ts).
