#!/bin/bash
# ============================================================
# setup-magic-ui.sh
# Configura Magic UI + React en el proyecto Astro
# Ejecutar DESPUÉS de npm install
# ============================================================

echo "🚀 Configurando Magic UI para TechSoluciones..."

# 1. Instalar dependencias adicionales de Magic UI
npm install clsx tailwind-merge @radix-ui/react-slot class-variance-authority

# 2. Instalar framer-motion si no está instalado
npm install framer-motion

# 3. Crear alias de ruta para componentes UI (necesario para shadcn/Magic UI)
echo "✅ Dependencias instaladas."
echo ""
echo "📁 Agrega esto a tu tsconfig.json en 'compilerOptions':"
echo '   "paths": { "@/*": ["./src/*"] }'
echo ""
echo "🎨 Ahora puedes instalar componentes de Magic UI desde:"
echo "   https://magicui.design/docs/installation/astro"
echo ""
echo "✅ Setup completo!"
