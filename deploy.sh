#!/bin/bash
# deploy.sh - Deploy automático para GitHub Pages
# Uso: chmod +x deploy.sh && ./deploy.sh

set -e

REPO_NAME="fernanda-lava-jato"
BRANCH="main"

echo "🚀 Deploy Fernanda Lava Jato → GitHub Pages"
echo "=========================================="

# Verificar se está na pasta correta
if [ ! -f "package.json" ]; then
    echo "❌ Execute na raiz do projeto (onde está package.json)"
    exit 1
fi

# Verificar gh CLI
if ! command -v gh &> /dev/null; then
    echo "❌ GitHub CLI (gh) não instalado"
    echo "   Instale: winget install GitHub.cli  (Windows)"
    echo "   Ou: brew install gh  (Mac/Linux)"
    exit 1
fi

# Verificar login
if ! gh auth status &> /dev/null; then
    echo "🔐 Fazendo login no GitHub..."
    gh auth login
fi

# Obter username
USERNAME=$(gh api user --jq '.login')
echo "👤 Usuário: $USERNAME"

# Verificar se repo existe
if gh repo view "$USERNAME/$REPO_NAME" &> /dev/null; then
    echo "📦 Repo já existe: $USERNAME/$REPO_NAME"
else
    echo "📦 Criando repo: $USERNAME/$REPO_NAME"
    gh repo create "$REPO_NAME" --public --source=. --push
fi

# Build
echo "🔨 Buildando para export estático..."
npm run build

# Deploy para gh-pages via Actions (push na main dispara workflow)
echo "📤 Push para GitHub (dispara GitHub Actions)..."
git add .
git commit -m "deploy: update site $(date '+%Y-%m-%d %H:%M')" || true
git push origin $BRANCH

# Aguardar Actions
echo "⏳ Aguardando GitHub Actions (30s)..."
sleep 30

# Verificar se Pages está ativo
PAGES_URL="https://$USERNAME.github.io/$REPO_NAME/"
echo ""
echo "✅ Deploy iniciado!"
echo "🌐 URL: $PAGES_URL"
echo ""
echo "📋 Próximos passos:"
echo "   1. Vá em: https://github.com/$USERNAME/$REPO_NAME/settings/pages"
echo "   2. Source: 'Deploy from a branch' → Branch: 'gh-pages' → Save"
echo "   3. Aguarde 1-2 min → Site online em: $PAGES_URL"
echo ""
echo "🔄 Deploys futuros: só 'git push'"

# Abrir no navegador (opcional)
if command -v start &> /dev/null; then
    start "$PAGES_URL"
elif command -v xdg-open &> /dev/null; then
    xdg-open "$PAGES_URL"
fi