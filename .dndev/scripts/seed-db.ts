import fs from 'node:fs';
import path from 'node:path';

/**
 * Seed script for Welcome to Madrid
 * Runs the SQL seed file located in apps/admin/supabase/seed.sql
 */
export default async function(ctx) {
  const seedFilePath = path.join(process.cwd(), 'apps/admin/supabase/seed.sql');
  
  if (!fs.existsSync(seedFilePath)) {
    throw new Error(`Seed file not found at: ${seedFilePath}`);
  }

  const sql = fs.readFileSync(seedFilePath, 'utf8');
  
  // Split by semicolon but ignore semicolons inside single quotes (simple regex)
  // This is a naive split, but usually works for standard seed files
  const statements = sql
    .split(/;(?=(?:[^']*'[^']*')*[^']*$)/)
    .map(s => s.trim())
    .filter(s => s.length > 0);

  console.log(`🚀 Starting seed: ${statements.length} statements found.`);

  for (const statement of statements) {
    try {
      await ctx.executeSQL(statement);
    } catch (error) {
      console.error('❌ Error executing statement:');
      console.error(statement.substring(0, 100) + '...');
      console.error(error.message);
      // We continue to next statement or throw depending on preference
      // For a seed, usually better to stop on first error
      throw error;
    }
  }

  console.log('✅ Seeding completed successfully!');
}
