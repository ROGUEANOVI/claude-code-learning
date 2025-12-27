#!/bin/bash

# Demo: Comandos Básicos de Claude Code
# Este script demuestra los comandos esenciales

echo "════════════════════════════════════════════════════════════════"
echo "   Demo: Comandos Básicos de Claude Code"
echo "════════════════════════════════════════════════════════════════"
echo ""

echo "📌 1. Ver versión de Claude Code:"
echo "   $ claude --version"
echo ""
read -p "Presiona Enter para continuar..."
claude --version
echo ""

echo "📌 2. Ver ayuda general:"
echo "   $ claude --help"
echo ""
read -p "Presiona Enter para continuar..."
claude --help | head -20
echo ""

echo "📌 3. Ver estado actual:"
echo "   $ claude -p '/status'"
echo ""
read -p "Presiona Enter para continuar..."
echo "(En sesión interactiva usarías: /status)"
echo ""

echo "📌 4. Modo print (no-interactivo):"
echo "   $ claude -p \"explain what this project does\""
echo ""
echo "Ejecutando consulta..."
claude -p "Dame un resumen breve (1-2 líneas) de qué es este proyecto de práctica" 2>/dev/null
echo ""

echo "📌 5. Referencias a archivos:"
echo "   Dentro de claude puedes usar @archivo para referenciar"
echo "   Ejemplo: @CLAUDE.md, @cheatsheet/comandos-esenciales.md"
echo ""

echo "📌 6. Comandos slash comunes:"
echo "   /help       - Ver ayuda"
echo "   /status     - Ver estado de sesión"
echo "   /memory     - Editar CLAUDE.md"
echo "   /cost       - Ver uso de tokens"
echo "   /model      - Cambiar modelo"
echo "   /resume     - Cambiar sesión"
echo ""

echo "📌 7. Atajos de teclado importantes:"
echo "   Ctrl+C      - Cancelar"
echo "   Ctrl+L      - Limpiar pantalla"
echo "   Shift+Tab   - Cambiar modo de permisos"
echo "   Esc Esc     - Rewind (deshacer)"
echo "   ?           - Ver todos los atajos"
echo ""

echo "════════════════════════════════════════════════════════════════"
echo "   Para practicar, ejecuta:"
echo "   $ claude"
echo "   Y prueba los comandos slash dentro de la sesión!"
echo "════════════════════════════════════════════════════════════════"
