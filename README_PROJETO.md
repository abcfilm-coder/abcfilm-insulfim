# ABC Film - Site Institucional

Site moderno e impactante para a ABC Film, empresa especializada em películas arquitetônicas, decorativas e de segurança com mais de 25 anos de experiência.

## 🎨 Design

### Paleta de Cores
- **Azul Profundo**: #0A1F44 (Cor primária)
- **Laranja Vibrante**: #FF6B35 (Cor de destaque)
- **Branco**: #FFFFFF (Background)

### Tipografia
- **Montserrat**: Títulos e headings (Bold/ExtraBold)
- **Inter**: Corpo de texto e parágrafos

### Estilo
- Design ousado com elementos grandes
- Gradientes sutis
- Sombras profundas
- Animações suaves
- Layout assimétrico

## 📋 Funcionalidades

### ✅ Implementadas

1. **Header Responsivo**
   - Navegação fixa no topo
   - Menu hamburger para mobile
   - Links de contato rápido

2. **Hero Section**
   - Título impactante com gradiente
   - CTAs principais
   - Estatísticas em destaque (+154 projetos, 99% satisfação)
   - Imagem de destaque com card flutuante

3. **Seção Sobre**
   - História da empresa
   - Diferenciais e benefícios
   - Imagens e estatísticas

4. **Seção de Serviços**
   - 3 categorias principais:
     * Películas Arquitetônicas
     * Películas Decorativas
     * Películas de Segurança
   - Cards com hover effects
   - Benefícios destacados
   - CTAs para orçamento

5. **Galeria de Projetos**
   - Sistema de filtros por categoria
   - Grid responsivo
   - Hover effects com informações
   - CTA para novos projetos

6. **Blog**
   - Grid de artigos
   - Categorias e datas
   - Imagens de destaque
   - Links para leitura completa

7. **Footer**
   - Links rápidos
   - Informações de contato
   - Localização
   - Redes sociais

8. **Formulário de Contato**
   - Modal popup
   - Campos: nome, email, telefone, cidade, informações do projeto
   - Integração com webhook do Make
   - Validação de campos

9. **Botão WhatsApp Flutuante**
   - Fixo no canto inferior direito
   - Abre o formulário de contato
   - Indicador de notificação

## 🔧 Configuração Necessária

### Webhook do Make

O formulário de contato precisa ser configurado com o webhook do Make. Veja instruções detalhadas em `WEBHOOK_SETUP.md`.

**Arquivo a editar:** `client/src/components/ContactModal.tsx`

**Linha 30:**
```typescript
const webhookUrl = 'YOUR_MAKE_WEBHOOK_URL_HERE';
```

Substitua pela URL do seu webhook do Make.

## 📱 Responsividade

O site é totalmente responsivo e otimizado para:
- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large Desktop (1440px+)

## 🚀 Tecnologias

- **React 19**: Framework principal
- **TypeScript**: Tipagem estática
- **Tailwind CSS 4**: Estilização
- **Shadcn/ui**: Componentes UI
- **Wouter**: Roteamento
- **Lucide React**: Ícones

## 📂 Estrutura de Arquivos

```
client/
├── src/
│   ├── components/
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── AboutSection.tsx
│   │   │   ├── ServicesSection.tsx
│   │   │   ├── GallerySection.tsx
│   │   │   └── BlogSection.tsx
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── ContactModal.tsx
│   │   └── WhatsAppButton.tsx
│   ├── App.tsx
│   └── index.css
└── public/
```

## 🎯 Próximos Passos (Opcional)

- [ ] Adicionar seção de localização com Google Maps
- [ ] Implementar sistema de blog completo com páginas individuais
- [ ] Adicionar mais projetos na galeria
- [ ] Integrar com CRM para gestão de leads
- [ ] Adicionar chat ao vivo
- [ ] Implementar sistema de agendamento online

## 📞 Informações de Contato

- **Telefone**: (11) 97886-8473 / (11) 4991-6259
- **E-mail**: abcfilm@peliculadecontrolesolar.com.br
- **Endereço**: Av. Pres. Kennedy, 2802 - Santa Paula, São Caetano do Sul - SP
- **CEP**: 09572-200

## 📝 Notas

- Todas as imagens estão usando placeholders do Unsplash
- O webhook do Make precisa ser configurado para o formulário funcionar
- As redes sociais no footer precisam dos links reais
- O blog está com conteúdo de exemplo, pode ser expandido conforme necessário
