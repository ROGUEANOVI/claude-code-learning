#!/bin/bash

# Demo: Git Workflow con Claude Code
# Demuestra cómo usar Claude Code para operaciones de Git

echo "════════════════════════════════════════════════════════════════"
echo "   Demo: Git Workflow con Claude Code"
echo "════════════════════════════════════════════════════════════════"
echo ""

echo "Este script demuestra cómo usar Claude Code con Git."
echo "Los comandos mostrados son los que usarías en una sesión real."
echo ""

echo "📌 Workflow típico con Claude Code:"
echo ""

echo "1️⃣  Ver estado actual:"
echo "   claude -p \"qué archivos he cambiado?\""
echo "   Equivalente a: git status"
echo ""

echo "2️⃣  Ver diferencias:"
echo "   claude -p \"muéstrame el git diff\""
echo "   Claude puede explicar los cambios en lenguaje natural"
echo ""

echo "3️⃣  Crear un commit:"
echo "   claude -p \"crea un commit con mensaje descriptivo\""
echo "   Claude analiza los cambios y genera mensaje apropiado"
echo ""

echo "4️⃣  Ver historial:"
echo "   claude -p \"muestra los últimos 5 commits\""
echo "   git log -5 --oneline"
echo ""

echo "5️⃣  Crear rama:"
echo "   claude -p \"crea una rama llamada feature/nueva-funcionalidad\""
echo "   git checkout -b feature/nueva-funcionalidad"
echo ""

echo "6️⃣  Cambiar de rama:"
echo "   claude -p \"cambia a la rama main\""
echo "   git checkout main"
echo ""

echo "7️⃣  Resolver conflictos:"
echo "   claude -p \"ayúdame a resolver conflictos de merge\""
echo "   Claude puede analizar conflictos y sugerir resolución"
echo ""

echo "8️⃣  Crear Pull Request:"
echo "   claude -p \"crea un PR para main\""
echo "   Usa gh CLI para crear PR con descripción completa"
echo ""

echo "════════════════════════════════════════════════════════════════"
echo "   Ejemplo Práctico"
echo "════════════════════════════════════════════════════════════════"
echo ""

if [ -d .git ]; then
  echo "✓ Este directorio es un repositorio Git"
  echo ""

  echo "Estado actual:"
  git status --short
  echo ""

  echo "Últimos 3 commits:"
  git log -3 --oneline 2>/dev/null || echo "Sin commits aún"
  echo ""
else
  echo "✗ Este directorio NO es un repositorio Git todavía"
  echo ""
  echo "Para practicar:"
  echo "1. Ejecuta: git init"
  echo "2. Haz algunos cambios"
  echo "3. Usa Claude Code para commitear: claude -p 'crea un commit inicial'"
  echo ""
fi

echo "════════════════════════════════════════════════════════════════"
echo "   Tips para Git con Claude Code:"
echo "════════════════════════════════════════════════════════════════"
echo ""
echo "• Claude analiza tus cambios y genera mensajes descriptivos"
echo "• Usa conventional commits (feat:, fix:, refactor:)"
echo "• Claude incluye co-author automáticamente"
echo "• Pide a Claude que revise cambios antes de commitear"
echo "• Usa Claude para resolver conflictos complejos"
echo ""

echo "Para practicar, ejecuta:"
echo "  $ claude"
echo "  > qué archivos he cambiado?"
echo "  > crea un commit descriptivo"
echo ""
