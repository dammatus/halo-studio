const fs = require('fs')
const path = require('path')

// Node.js script para convertir fuentes TTF/OTF a WOFF2
// Instalar dependencias: npm install ttf2woff2

const ttf2woff2 = require('ttf2woff2')

const srcDir = path.join(__dirname, '../assets/fonts-src')
const destDir = path.join(__dirname, '../public/fonts')

// Asegurar que el directorio de destino existe
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true })
}

// Convertir archivos de fuente
const fontFiles = fs.readdirSync(srcDir).filter(file => 
  file.endsWith('.ttf') || file.endsWith('.otf')
)

console.log('🎨 Construyendo fuentes para Halo Studio...\n')

fontFiles.forEach(file => {
  const srcPath = path.join(srcDir, file)
  const baseName = path.parse(file).name
  const destPath = path.join(destDir, `${baseName}.woff2`)
  
  try {
    const input = fs.readFileSync(srcPath)
    const output = ttf2woff2(input)
    fs.writeFileSync(destPath, output)
    
    console.log(`✅ ${file} → ${baseName}.woff2`)
  } catch (error) {
    console.error(`❌ Error procesando ${file}:`, error.message)
  }
})

console.log('\n🎯 ¡Fuentes construidas exitosamente!')
console.log('Las fuentes están listas para usar en /public/fonts/')