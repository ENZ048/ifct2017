// Copyright (C) 2025 Subhajit Sahu
// SPDX-License-Identifier: AGPL-3.0-or-later
// See LICENSE for full terms

/**
 * Example: How to use the compositions JSON file
 * 
 * This example demonstrates loading and working with the food composition data
 * in JSON format. The JSON file contains detailed nutritional information for
 * 542 key foods in India.
 */

// Example 1: Load and display all foods
async function example1() {
  console.log("Example 1: Loading all food data\n");
  
  const foods = JSON.parse(
    await Deno.readTextFile("./compositions/index.json")
  );
  
  console.log(`Total foods: ${foods.length}`);
  console.log(`First food: ${foods[0].name} (${foods[0].code})`);
}

// Example 2: Find foods by code
async function example2() {
  console.log("\nExample 2: Find food by code\n");
  
  const foods = JSON.parse(
    await Deno.readTextFile("./compositions/index.json")
  );
  
  const mango = foods.find((f: any) => f.code === "E053");
  if (mango) {
    console.log("Food:", mango.name);
    console.log("Scientific name:", mango.scie);
    console.log("Energy:", mango.enerc, "kcal");
    console.log("Protein:", mango.protcnt, "g");
    console.log("Vitamin C:", mango.vitc, "mg");
  }
}

// Example 3: Filter foods by group
async function example3() {
  console.log("\nExample 3: Filter foods by group\n");
  
  const foods = JSON.parse(
    await Deno.readTextFile("./compositions/index.json")
  );
  
  const fruits = foods.filter((f: any) => f.grup === "Fruits");
  console.log(`Found ${fruits.length} fruits`);
  console.log("Sample fruits:", fruits.slice(0, 5).map((f: any) => f.name).join(", "));
}

// Example 4: Find high-protein foods
async function example4() {
  console.log("\nExample 4: Find high-protein foods\n");
  
  const foods = JSON.parse(
    await Deno.readTextFile("./compositions/index.json")
  );
  
  const highProtein = foods
    .filter((f: any) => f.protcnt > 20)
    .sort((a: any, b: any) => b.protcnt - a.protcnt)
    .slice(0, 10);
  
  console.log("Top 10 high-protein foods:");
  highProtein.forEach((f: any, i: number) => {
    console.log(`${i + 1}. ${f.name}: ${f.protcnt}g protein`);
  });
}

// Example 5: Calculate average nutrient values
async function example5() {
  console.log("\nExample 5: Calculate average nutrient values\n");
  
  const foods = JSON.parse(
    await Deno.readTextFile("./compositions/index.json")
  );
  
  const avgEnergy = foods.reduce((sum: number, f: any) => sum + (f.enerc || 0), 0) / foods.length;
  const avgProtein = foods.reduce((sum: number, f: any) => sum + (f.protcnt || 0), 0) / foods.length;
  const avgFat = foods.reduce((sum: number, f: any) => sum + (f.fatce || 0), 0) / foods.length;
  
  console.log("Average values across all foods:");
  console.log(`Energy: ${avgEnergy.toFixed(2)} kcal`);
  console.log(`Protein: ${avgProtein.toFixed(2)} g`);
  console.log(`Fat: ${avgFat.toFixed(2)} g`);
}

// Run all examples
if (import.meta.main) {
  await example1();
  await example2();
  await example3();
  await example4();
  await example5();
}
