// Copyright (C) 2025 Subhajit Sahu
// SPDX-License-Identifier: AGPL-3.0-or-later
// See LICENSE for full terms


function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  
  result.push(current);
  return result;
}


async function generateCompositionsJson() {
  console.log("Reading compositions CSV...");
  const csvPath = "./compositions/index.csv";
  const jsonPath = "./compositions/index.json";
  
  // Read CSV file
  const data = await Deno.readTextFile(csvPath);
  const lines = data.split('\n').filter(line => line.trim() && !line.startsWith('#'));
  
  if (lines.length === 0) {
    console.error("No data found in CSV file");
    return;
  }
  
  // First row contains headers
  const headers = parseCSVLine(lines[0]);
  const foods = [];
  
  // Process each row (skip header)
  for (let i = 1; i < lines.length; i++) {
    const row = parseCSVLine(lines[i]);
    const food: Record<string, unknown> = {};
    
    for (let j = 0; j < headers.length; j++) {
      const header = headers[j];
      let value: unknown = row[j] || '';
      
      // Try to parse numeric values
      if (value && typeof value === 'string' && value.trim() !== '') {
        const numValue = parseFloat(value);
        if (!isNaN(numValue)) {
          value = numValue;
        }
      }
      
      food[header] = value === '' ? null : value;
    }
    
    foods.push(food);
  }
  
  console.log(`Processed ${foods.length} food entries`);
  
  // Write JSON file with nice formatting
  const jsonContent = JSON.stringify(foods, null, 2);
  await Deno.writeTextFile(jsonPath, jsonContent);
  
  console.log(`JSON file written to ${jsonPath}`);
  console.log(`File size: ${(jsonContent.length / 1024).toFixed(2)} KB`);
}

// Run the generator
if (import.meta.main) {
  await generateCompositionsJson();
}
