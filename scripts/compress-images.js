#!/usr/bin/env node

import imagemin from 'imagemin';
import imageminMozjpeg from 'imagemin-mozjpeg';
import imageminPngquant from 'imagemin-pngquant';
import imageminSvgo from 'imagemin-svgo';
import imageminGifsicle from 'imagemin-gifsicle';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const publicDir = path.join(__dirname, '../public');
const outputDir = path.join(publicDir, 'compressed');

// Ensure output directory exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function compressImages() {
  console.log('🖼️  Starting image compression...');
  
  try {
    // Get file sizes before compression
    const getDirectorySize = (dirPath) => {
      let totalSize = 0;
      const files = fs.readdirSync(dirPath);
      
      files.forEach(file => {
        const filePath = path.join(dirPath, file);
        const stats = fs.statSync(filePath);
        if (stats.isFile() && /\.(jpg|jpeg|png|gif|svg)$/i.test(file)) {
          totalSize += stats.size;
        }
      });
      
      return totalSize;
    };

    const originalSize = getDirectorySize(publicDir);
    console.log(`📊 Original total size: ${(originalSize / 1024 / 1024).toFixed(2)} MB`);

    // Compress images
    const files = await imagemin([`${publicDir}/*.{jpg,jpeg,png,gif,svg}`], {
      destination: outputDir,
      plugins: [
        imageminMozjpeg({
          quality: 75,
          progressive: true
        }),
        imageminPngquant({
          quality: [0.6, 0.8],
          speed: 4
        }),
        imageminGifsicle({
          optimizationLevel: 7,
          interlaced: false
        }),
        imageminSvgo({
          plugins: [
            {
              name: 'removeViewBox',
              active: false
            },
            {
              name: 'removeEmptyAttrs', 
              active: false
            }
          ]
        })
      ]
    });

    // Get compressed sizes
    const compressedSize = getDirectorySize(outputDir);
    const savings = originalSize - compressedSize;
    const savingsPercent = ((savings / originalSize) * 100).toFixed(1);

    console.log(`✅ Compressed ${files.length} images`);
    console.log(`📊 Compressed total size: ${(compressedSize / 1024 / 1024).toFixed(2)} MB`);
    console.log(`💾 Space saved: ${(savings / 1024 / 1024).toFixed(2)} MB (${savingsPercent}%)`);
    
    // Log individual file details
    files.forEach(file => {
      const originalPath = file.sourcePath;
      const compressedPath = file.destinationPath;
      
      if (fs.existsSync(originalPath) && fs.existsSync(compressedPath)) {
        const originalStat = fs.statSync(originalPath);
        const compressedStat = fs.statSync(compressedPath);
        const fileSavings = ((originalStat.size - compressedStat.size) / originalStat.size * 100).toFixed(1);
        
        console.log(`   ${path.basename(originalPath)}: ${(originalStat.size / 1024).toFixed(1)}KB → ${(compressedStat.size / 1024).toFixed(1)}KB (${fileSavings}% reduction)`);
      }
    });

    console.log(`\n📁 Compressed images saved to: ${outputDir}`);
    console.log('💡 Tip: Review the compressed images and replace originals if satisfied with quality');
    
  } catch (error) {
    console.error('❌ Error compressing images:', error);
    process.exit(1);
  }
}

compressImages();
