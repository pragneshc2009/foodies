import sql from "better-sqlite3";

const db = new sql("meals.db");

export async function getMeals() {
  await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate a delay
  
  //throw new Error("Failed to fetch meals"); // Simulate an error
  const stmt = db.prepare("SELECT * FROM meals");
  return stmt.all();
}

export async function getMeal(slug) {
  const stmt = db.prepare("SELECT * FROM meals WHERE slug = ?");
  return stmt.get(slug);
}