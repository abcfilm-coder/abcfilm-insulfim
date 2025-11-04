# ABC Film - Website Películas de Controle Solar

Site moderno, responsivo e totalmente funcional para ABC Film, especialista em películas arquitetônicas, decorativas, de segurança e automotivas.

## 📋 Estrutura de Arquivos

```
dist-export/
├── index.html              # Página principal (HTML)
├── css/
│   └── style.css           # Estilos CSS (tema escuro, responsivo)
├── js/
│   └── script.js           # Funcionalidades JavaScript
├── images/
│   ├── logo.png            # Logo da ABC Film
│   ├── whatsapp-icon.png   # Ícone WhatsApp
│   └── whatsapp-icon.ico   # Ícone alternativo
└── README.md               # Este arquivo
```

## 🚀 Como Fazer Upload na Sua Hospedagem

### Opção 1: Via FTP/SFTP (Recomendado)
1. Use um cliente FTP como FileZilla, WinSCP ou Transmit
2. Conecte-se ao seu servidor com as credenciais fornecidas pela hospedagem
3. Navegue até a pasta raiz do seu site (geralmente `public_html/` ou `www/`)
4. Faça upload de todos os arquivos mantendo a estrutura de pastas
5. Certifique-se de que `index.html` está na raiz do domínio

### Opção 2: Via Gerenciador de Arquivos (cPanel/Plesk)
1. Acesse o painel de controle da sua hospedagem
2. Abra o Gerenciador de Arquivos
3. Navegue até a pasta raiz do site
4. Crie as pastas: `css`, `js`, `images`
5. Faça upload dos arquivos correspondentes
6. Permissões: 644 para arquivos, 755 para pastas

### Opção 3: Via Git/GitHub
1. Faça push dos arquivos para um repositório GitHub
2. Configure o deploy automático na sua hospedagem
3. Ou faça clone do repositório no servidor

## ⚙️ Configuração Necessária (IMPORTANTE!)

### 1. Configurar Webhook do Make (OBRIGATÓRIO)

O formulário de contato NÃO funcionará sem isso!

1. Abra o arquivo `js/script.js`
2. Procure pela linha: `const webhookUrl = 'YOUR_MAKE_WEBHOOK_URL_HERE';`
3. Substitua `'YOUR_MAKE_WEBHOOK_URL_HERE'` pela URL do seu webhook do Make

**Como obter a URL do webhook:**
- Acesse https://www.make.com
- Crie um novo cenário (scenario)
- Adicione um módulo "Webhooks" como trigger
- Copie a URL fornecida
- Cole no arquivo `js/script.js`

**Exemplo:**
```javascript
const webhookUrl = 'https://hook.make.com/abcd1234efgh5678ijkl9012';
```

### 2. Atualizar Informações de Contato

No arquivo `index.html`, procure e atualize:

**Telefone:**
- Procure por: `(11) 97886-8473`
- Substitua pelo seu número

**Email:**
- Procure por: `abcfilm@peliculadecontrolesolar.com.br`
- Substitua pelo seu email

**Endereço:**
- Procure por: `São Paulo - SP`
- Substitua pela sua localização

**Redes Sociais (no footer):**
```html
<a href="https://instagram.com/seu-perfil" target="_blank">Instagram</a>
<a href="https://facebook.com/seu-perfil" target="_blank">Facebook</a>
<a href="https://youtube.com/@seu-canal" target="_blank">YouTube</a>
```

### 3. Adicionar Fotos Reais da Galeria

1. Prepare suas fotos (recomendado: 400x300px, formato JPG/PNG)
2. Faça upload das fotos para a pasta `images/gallery/` no servidor
3. Edite o arquivo `index.html`
4. Procure pela seção `<!-- Gallery Section -->`
5. Substitua as URLs das imagens:

**De:**
```html
<img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop" alt="Projeto 1">
```

**Para:**
```html
<img src="images/gallery/projeto-1.jpg" alt="Projeto 1">
```

### 4. Adicionar Seus Vídeos do YouTube

1. Abra o arquivo `index.html`
2. Procure pela seção `<!-- Videos Section -->`
3. Encontre os `<iframe>` com YouTube
4. Substitua o ID do vídeo (exemplo: `dQw4w9WgXcQ`)

**Como obter o ID:**
- Abra seu vídeo no YouTube
- A URL é: `https://www.youtube.com/watch?v=**SEU_ID_AQUI**`

**Exemplo:**
```html
<iframe src="https://www.youtube.com/embed/SEU_ID_AQUI" ...></iframe>
```

### 5. Atualizar Mapa (Opcional)

Para adicionar seu próprio mapa do Google:

1. Acesse https://www.google.com/maps
2. Procure por sua localização
3. Clique em "Compartilhar"
4. Selecione "Incorporar um mapa"
5. Copie o código `<iframe>`
6. Substitua no arquivo `index.html` (procure por `google.com/maps/embed`)

## ✨ Funcionalidades Implementadas

✅ **Design Responsivo** - Perfeito em desktop, tablet e mobile
✅ **Modal de Formulário** - Popup elegante e funcional
✅ **Integração Make** - Webhook configurável para receber leads
✅ **Carrossel de Depoimentos** - Autoplay com navegação manual
✅ **FAQ Interativo** - Accordion com perguntas e respostas
✅ **Galeria com Filtros** - Filtre projetos por categoria
✅ **Botão WhatsApp** - Abre formulário para contato
✅ **Animações Suaves** - Efeitos ao rolar a página
✅ **SEO Básico** - Meta tags e estrutura semântica
✅ **Mapa Interativo** - Google Maps embarcado

## 🎨 Personalização

### Alterar Cores

Edite o arquivo `css/style.css` e procure pela seção `:root`:

```css
:root {
    --primary-dark: #0A1F44;      /* Azul escuro - fundo principal */
    --primary-darker: #000000;    /* Preto - fundo alternado */
    --accent-orange: #FF6B35;     /* Laranja - destaque */
    --text-white: #FFFFFF;        /* Branco - texto principal */
    --text-gray: #D1D5DB;         /* Cinza claro - texto secundário */
    --text-gray-dark: #9CA3AF;    /* Cinza escuro - texto terciário */
}
```

### Alterar Fontes

O site usa Google Fonts. Para mudar:

1. Abra `index.html`
2. Procure por: `<link href="https://fonts.googleapis.com/css2?family=..."`
3. Visite https://fonts.google.com
4. Escolha suas fontes
5. Copie o link fornecido
6. Substitua no arquivo

### Adicionar Mais Serviços

1. Abra `index.html`
2. Procure pela seção `<!-- Services Section -->`
3. Copie um `<div class="service-card">` completo
4. Cole após o último card
5. Edite: título, descrição, ícone e lista de features

## 📱 Testar Responsividade

1. Abra o site em seu navegador
2. Pressione `F12` para abrir o Developer Tools
3. Clique no ícone de "Responsive Design Mode" (ou Ctrl+Shift+M)
4. Teste em diferentes tamanhos: mobile, tablet, desktop

## 🔧 Troubleshooting

### Modal não abre ao clicar em "Solicitar Orçamento"
- Verifique se `js/script.js` está sendo carregado (F12 > Console)
- Procure por erros JavaScript
- Certifique-se de que o arquivo está no caminho correto

### Formulário não envia dados
- Verifique se o webhook do Make está configurado corretamente em `js/script.js`
- Teste o webhook no Make para garantir que está ativo
- Abra o console (F12) e procure por mensagens de erro

### Imagens não aparecem
- Verifique se as URLs estão corretas
- Use caminhos relativos para imagens locais: `images/minha-foto.jpg`
- Certifique-se de que as imagens estão hospedadas em um servidor acessível
- Verifique as permissões dos arquivos (644)

### Site não fica responsivo
- Verifique se o meta tag viewport está presente: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
- Teste em diferentes navegadores
- Limpe o cache do navegador (Ctrl+Shift+Delete)

### Carrossel de depoimentos não funciona
- Verifique se `js/script.js` está carregando
- Abra o console e procure por erros
- Certifique-se de que há pelo menos 2 depoimentos no HTML

### FAQ não abre as respostas
- Clique diretamente no texto da pergunta
- Verifique se `js/script.js` está carregando
- Procure por erros no console (F12)

## 📊 Otimizações Recomendadas

1. **Adicione Google Analytics:**
   - Crie uma conta em https://analytics.google.com
   - Copie o código de rastreamento
   - Cole no `<head>` do `index.html`

2. **Configure Google Search Console:**
   - Acesse https://search.google.com/search-console
   - Adicione seu domínio
   - Envie o sitemap

3. **Otimize Imagens:**
   - Comprima imagens antes de fazer upload
   - Use formatos modernos (WebP)
   - Redimensione para o tamanho necessário

4. **Ative HTTPS:**
   - Solicite um certificado SSL à sua hospedagem
   - Redirecione HTTP para HTTPS

## 🔒 Segurança

- ✅ Valide os dados do formulário no servidor (Make)
- ✅ Use HTTPS em seu domínio
- ✅ Implemente rate limiting no webhook do Make
- ✅ Não exponha informações sensíveis no código

## 📞 Contato

Para dúvidas sobre o site:
- **Telefone**: (11) 97886-8473
- **Email**: abcfilm@peliculadecontrolesolar.com.br
- **WhatsApp**: [11] 97886-8473

## 📄 Licença

Este site foi desenvolvido especificamente para ABC Film. Todos os direitos reservados © 2024.

---

**Desenvolvido com ❤️ por Manus**
**Última atualização:** Novembro de 2024
