#!/bin/bash

# Build script for Ordo Missae website
# Converts Markdown to HTML using Pandoc with custom styling

set -e  # Exit on any error

echo "🔨 Building Ordo Missae website..."

# Check if pandoc is installed
if ! command -v pandoc &> /dev/null; then
    echo "❌ Error: Pandoc is not installed."
    echo "Please install Pandoc from https://pandoc.org/installing.html"
    exit 1
fi

# Input and output files
INPUT_FILE="Ordo Missæ.md"
OUTPUT_FILE="index.html"
CSS_FILE="style.css"
JS_FILE="script.js"

# Check if input file exists
if [ ! -f "$INPUT_FILE" ]; then
    echo "❌ Error: Input file '$INPUT_FILE' not found."
    exit 1
fi

# Check if CSS file exists
if [ ! -f "$CSS_FILE" ]; then
    echo "⚠️  Warning: CSS file '$CSS_FILE' not found."
fi

# Check if JavaScript file exists
if [ ! -f "$JS_FILE" ]; then
    echo "⚠️  Warning: JavaScript file '$JS_FILE' not found."
fi

# Build the HTML file
echo "📝 Converting Markdown to HTML..."

pandoc "$INPUT_FILE" \
    --from markdown+smart+yaml_metadata_block+header_attributes \
    --to html5 \
    --output "$OUTPUT_FILE" \
    --standalone \
    --embed-resources  \
    --css="$CSS_FILE" \
    --metadata pagetitle="Ordo Missæ" \
    --metadata charset="utf-8" \
    --metadata viewport="width=device-width, initial-scale=1.0" \
    --template=template.html 2>/dev/null || \
pandoc "$INPUT_FILE" \
    --from markdown+smart+yaml_metadata_block+header_attributes \
    --to html5 \
    --output "$OUTPUT_FILE" \
    --standalone \
    --embed-resources \
    --css="$CSS_FILE" \
    --metadata pagetitle="Ordo Missæ" \
    --metadata charset="utf-8" \
    --metadata viewport="width=device-width, initial-scale=1.0"

if [ $? -eq 0 ]; then
    echo "✅ Successfully generated '$OUTPUT_FILE'"
    
    # Get file size for user info
    if command -v stat &> /dev/null; then
        SIZE=$(stat -c%s "$OUTPUT_FILE" 2>/dev/null || stat -f%z "$OUTPUT_FILE" 2>/dev/null || echo "unknown")
        if [ "$SIZE" != "unknown" ]; then
            SIZE_MB=$(echo "scale=2; $SIZE / 1024 / 1024" | bc 2>/dev/null || echo "")
            if [ -n "$SIZE_MB" ]; then
                echo "📄 File size: ${SIZE_MB} MB"
            fi
        fi
    fi
    
    echo ""
    echo "🌐 Your website is ready!"
    echo "📁 Open '$OUTPUT_FILE' in your web browser to view it."
    echo ""
    echo "💡 Features available:"
    echo "   • FSSP-style liturgical formatting"
    echo "   • Toggle button to hide/show explanations"
    echo "   • Responsive design for mobile devices"
    echo "   • Print-friendly styling"
    echo ""
    echo "🚀 To deploy to GitHub Pages:"
    echo "   1. Commit and push the generated '$OUTPUT_FILE' to your repository"
    echo "   2. Enable GitHub Pages in repository settings"
    echo "   3. Select 'Deploy from a branch' and choose your main branch"
    
else
    echo "❌ Error: Failed to generate HTML file."
    echo "Please check your Markdown syntax and try again."
    exit 1
fi

# Optional: Open in browser (commented out by default)
# if command -v xdg-open &> /dev/null; then
#     xdg-open "$OUTPUT_FILE"
# elif command -v open &> /dev/null; then
#     open "$OUTPUT_FILE"
# fi