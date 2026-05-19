#!/usr/bin/env node

import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const publicDir = path.join(__dirname, '../public');
const outputDir = path.join(publicDir, 'optimized');

// Ensure output directory exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function compressImage(inputPath, outputPath, options = {}) {
  try {
    const {
      jpegQuality = 75,
      pngQuality = 80,
      webpQuality = 80,
      maxWidth = 1920,
      maxHeight = 1080
    } = options;

    const ext = path.extname(inputPath).toLowerCase();
    let processor = sharp(inputPath);

    // Get original dimensions
    const metadata = await processor.metadata();
    console.log(`📸 Processing: ${path.basename(inputPath)} (${metadata.width}x${metadata.height})`);

    // Resize if too large
    if (metadata.width > maxWidth || metadata.height > maxHeight) {
      processor = processor.resize(maxWidth, maxHeight, {
        fit: 'inside',
        withoutEnlargement: true
      });
      console.log(`   📏 Resizing to fit within ${maxWidth}x${maxHeight}`);
    }

    // Apply compression based on file type
    switch (ext) {
      case '.jpg':
      case '.jpeg':
        processor = processor.jpeg({ quality: jpegQuality, progressive: true });
        break;
      case '.png':
        processor = processor.png({ quality: pngQuality, compressionLevel: 9 });
        break;
      case '.webp':
        processor = processor.webp({ quality: webpQuality });
        break;
      default:
        console.log(`   ⚠️ Skipping unsupported format: ${ext}`);
        return null;
    }

    await processor.toFile(outputPath);
    return true;
  } catch (error) {
    console.error(`   ❌ Error processing ${path.basename(inputPath)}:`, error.message);
    return false;
  }
}

async function compressImages() {
  console.log('🖼️  Starting safe image compression with Sharp...\n');
  
  try {
    const files = fs.readdirSync(publicDir);
    const imageFiles = files.filter(file => 
      /\.(jpg|jpeg|png)$/i.test(file) && !file.startsWith('.')
    );

    if (imageFiles.length === 0) {
      console.log('❌ No supported images found');
      return;
    }

    let totalOriginalSize = 0;
    let totalCompressedSize = 0;
    let successCount = 0;

    for (const file of imageFiles) {
      const inputPath = path.join(publicDir, file);
      const outputPath = path.join(outputDir, file);

      // Get original size
      const originalStats = fs.statSync(inputPath);
      totalOriginalSize += originalStats.size;

      // Compress image
      const success = await compressImage(inputPath, outputPath, {
        jpegQuality: 75,
        pngQuality: 70, // More aggressive for PNG
        maxWidth: 1920,
        maxHeight: 1080
      });

      if (success && fs.existsSync(outputPath)) {
        const compressedStats = fs.statSync(outputPath);
        totalCompressedSize += compressedStats.size;
        
        const originalSizeKB = (originalStats.size / 1024).toFixed(1);
        const compressedSizeKB = (compressedStats.size / 1024).toFixed(1);
        const savings = ((originalStats.size - compressedStats.size) / originalStats.size * 100).toFixed(1);
        
        console.log(`   ✅ ${originalSizeKB}KB → ${compressedSizeKB}KB (${savings}% smaller)\n`);
        successCount++;
      } else {
        console.log(`   ❌ Failed to compress\n`);
      }
    }

    // Summary
    const totalSavings = totalOriginalSize - totalCompressedSize;
    const savingsPercent = ((totalSavings / totalOriginalSize) * 100).toFixed(1);

    console.log('📊 Compression Summary:');
    console.log('=' * 40);
    console.log(`✅ Successfully compressed: ${successCount}/${imageFiles.length} images`);
    console.log(`📦 Original total size: ${(totalOriginalSize / 1024 / 1024).toFixed(2)} MB`);
    console.log(`📦 Compressed total size: ${(totalCompressedSize / 1024 / 1024).toFixed(2)} MB`);
    console.log(`💾 Total space saved: ${(totalSavings / 1024 / 1024).toFixed(2)} MB (${savingsPercent}%)`);
    console.log(`📁 Optimized images saved to: ${outputDir}`);
    
    if (successCount > 0) {
      console.log('\n💡 Next steps:');
      console.log('1. Review the optimized images in the /public/optimized folder');
      console.log('2. If quality is acceptable, replace original images with optimized versions');
      console.log('3. Run: npm run replace-with-optimized (to be created)');
    }

  } catch (error) {
    console.error('❌ Error during compression:', error);
    process.exit(1);
  }
}

compressImages();
