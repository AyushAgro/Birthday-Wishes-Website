#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const publicDir = path.join(__dirname, '../public');
const optimizedDir = path.join(publicDir, 'optimized');
const backupDir = path.join(publicDir, 'originals-backup');

async function replaceWithOptimized() {
  console.log('🔄 Replacing original images with optimized versions...\n');
  
  if (!fs.existsSync(optimizedDir)) {
    console.log('❌ Optimized directory not found. Run npm run compress-images first.');
    return;
  }

  // Create backup directory
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
    console.log('📁 Created backup directory for original images');
  }

  try {
    const optimizedFiles = fs.readdirSync(optimizedDir);
    
    if (optimizedFiles.length === 0) {
      console.log('❌ No optimized images found');
      return;
    }

    let replacedCount = 0;
    let totalSizeBefore = 0;
    let totalSizeAfter = 0;

    for (const file of optimizedFiles) {
      const originalPath = path.join(publicDir, file);
      const optimizedPath = path.join(optimizedDir, file);
      const backupPath = path.join(backupDir, file);

      if (fs.existsSync(originalPath)) {
        // Get file sizes
        const originalStats = fs.statSync(originalPath);
        const optimizedStats = fs.statSync(optimizedPath);
        
        totalSizeBefore += originalStats.size;
        totalSizeAfter += optimizedStats.size;

        // Backup original
        fs.copyFileSync(originalPath, backupPath);
        
        // Replace with optimized
        fs.copyFileSync(optimizedPath, originalPath);
        
        const originalSizeKB = (originalStats.size / 1024).toFixed(1);
        const optimizedSizeKB = (optimizedStats.size / 1024).toFixed(1);
        const savings = ((originalStats.size - optimizedStats.size) / originalStats.size * 100).toFixed(1);
        
        console.log(`✅ ${file}: ${originalSizeKB}KB → ${optimizedSizeKB}KB (${savings}% smaller)`);
        replacedCount++;
      }
    }

    const totalSavings = totalSizeBefore - totalSizeAfter;
    const savingsPercent = ((totalSavings / totalSizeBefore) * 100).toFixed(1);

    console.log('\n📊 Replacement Summary:');
    console.log('=' * 40);
    console.log(`✅ Replaced: ${replacedCount} images`);
    console.log(`📦 Original total size: ${(totalSizeBefore / 1024 / 1024).toFixed(2)} MB`);
    console.log(`📦 New total size: ${(totalSizeAfter / 1024 / 1024).toFixed(2)} MB`);
    console.log(`💾 Total space saved: ${(totalSavings / 1024 / 1024).toFixed(2)} MB (${savingsPercent}%)`);
    console.log(`🔒 Original images backed up to: ${backupDir}`);

    console.log('\n✨ Image optimization complete!');
    console.log('💡 Your website should now load much faster!');
    
    // Clean up optimized directory
    console.log(`\n🧹 Cleaning up optimized directory...`);
    fs.rmSync(optimizedDir, { recursive: true, force: true });
    console.log('✅ Cleanup complete');

  } catch (error) {
    console.error('❌ Error during replacement:', error);
    process.exit(1);
  }
}

replaceWithOptimized();
