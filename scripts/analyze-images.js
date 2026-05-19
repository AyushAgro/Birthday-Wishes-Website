#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const publicDir = path.join(__dirname, '../public');

function analyzeImages() {
  console.log('🔍 Analyzing images in public directory...\n');
  
  try {
    const files = fs.readdirSync(publicDir);
    const imageFiles = files.filter(file => 
      /\.(jpg|jpeg|png|gif|svg|webp)$/i.test(file)
    );

    if (imageFiles.length === 0) {
      console.log('❌ No images found in public directory');
      return;
    }

    let totalSize = 0;
    const largeImages = [];
    const imageStats = [];

    console.log('📊 Image Analysis Report:');
    console.log('=' * 50);

    imageFiles.forEach(file => {
      const filePath = path.join(publicDir, file);
      const stats = fs.statSync(filePath);
      const sizeKB = stats.size / 1024;
      const sizeMB = sizeKB / 1024;
      
      totalSize += stats.size;
      
      const sizeInfo = {
        name: file,
        sizeKB: sizeKB.toFixed(1),
        sizeMB: sizeMB.toFixed(2),
        bytes: stats.size
      };
      
      imageStats.push(sizeInfo);
      
      // Flag large images (>1MB)
      if (sizeMB > 1) {
        largeImages.push(sizeInfo);
      }
    });

    // Sort by size (largest first)
    imageStats.sort((a, b) => b.bytes - a.bytes);

    // Display results
    imageStats.forEach((img, index) => {
      const indicator = img.sizeMB > 1 ? '🔴' : img.sizeKB > 500 ? '🟡' : '🟢';
      console.log(`${indicator} ${img.name.padEnd(40)} ${img.sizeKB.padStart(8)} KB (${img.sizeMB} MB)`);
    });

    console.log('\n📈 Summary:');
    console.log(`Total images: ${imageFiles.length}`);
    console.log(`Total size: ${(totalSize / 1024 / 1024).toFixed(2)} MB`);
    console.log(`Average size: ${(totalSize / imageFiles.length / 1024).toFixed(1)} KB`);

    if (largeImages.length > 0) {
      console.log(`\n⚠️  Large images found (>1MB): ${largeImages.length}`);
      largeImages.forEach(img => {
        console.log(`   - ${img.name}: ${img.sizeMB} MB`);
      });
      console.log('\n💡 Recommendation: Consider compressing these large images');
      console.log('   Run: npm run compress-images');
    } else {
      console.log('\n✅ All images are reasonably sized (<1MB each)');
    }

    // Size categories
    const small = imageStats.filter(img => img.bytes < 100 * 1024).length; // <100KB
    const medium = imageStats.filter(img => img.bytes >= 100 * 1024 && img.bytes < 500 * 1024).length; // 100KB-500KB
    const large = imageStats.filter(img => img.bytes >= 500 * 1024 && img.bytes < 1024 * 1024).length; // 500KB-1MB
    const extraLarge = imageStats.filter(img => img.bytes >= 1024 * 1024).length; // >1MB

    console.log('\n📊 Size Distribution:');
    console.log(`🟢 Small (<100KB): ${small} images`);
    console.log(`🟡 Medium (100-500KB): ${medium} images`);
    console.log(`🟠 Large (500KB-1MB): ${large} images`);
    console.log(`🔴 Extra Large (>1MB): ${extraLarge} images`);

  } catch (error) {
    console.error('❌ Error analyzing images:', error);
  }
}

analyzeImages();
