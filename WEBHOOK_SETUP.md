# Configuração do Webhook do Make

## Como Configurar o Formulário de Contato

O site está configurado para enviar os dados do formulário para um webhook do Make. Siga os passos abaixo para configurar:

### 1. Criar Webhook no Make

1. Acesse [make.com](https://www.make.com) e faça login
2. Crie um novo cenário (Scenario)
3. Adicione um módulo **Webhooks > Custom Webhook**
4. Clique em **Create a webhook**
5. Dê um nome (ex: "ABC Film - Formulário de Contato")
6. Copie a URL do webhook gerada

### 2. Atualizar o Código do Site

Abra o arquivo `client/src/components/ContactModal.tsx` e localize a linha:

```typescript
const webhookUrl = 'YOUR_MAKE_WEBHOOK_URL_HERE';
```

Substitua `'YOUR_MAKE_WEBHOOK_URL_HERE'` pela URL do webhook que você copiou do Make.

**Exemplo:**
```typescript
const webhookUrl = 'https://hook.us1.make.com/abc123xyz456';
```

### 3. Dados Enviados pelo Formulário

O formulário envia os seguintes campos em formato JSON:

```json
{
  "nome": "Nome completo do cliente",
  "email": "email@cliente.com",
  "telefone": "(11) 99999-9999",
  "cidade": "São Paulo",
  "informacoes": "Detalhes do projeto..."
}
```

### 4. Configurar Ações no Make

Após receber os dados no webhook, você pode configurar ações como:

- **Enviar e-mail** para a equipe da ABC Film
- **Adicionar contato** em CRM (Google Sheets, Notion, etc.)
- **Enviar notificação** no Slack/Discord
- **Criar tarefa** em gerenciador de projetos

### 5. Exemplo de Cenário no Make

**Módulo 1: Webhook**
- Recebe os dados do formulário

**Módulo 2: Gmail (ou outro serviço de e-mail)**
- Para: abcfilm@peliculadecontrolesolar.com.br
- Assunto: Novo Lead - {{nome}}
- Corpo:
  ```
  Nome: {{nome}}
  E-mail: {{email}}
  Telefone: {{telefone}}
  Cidade: {{cidade}}
  
  Informações do Projeto:
  {{informacoes}}
  ```

**Módulo 3: Google Sheets (opcional)**
- Adiciona uma nova linha com os dados do lead

### 6. Testar o Webhook

1. Salve as alterações no código
2. Acesse o site e preencha o formulário
3. Clique em "Enviar"
4. Verifique no Make se os dados foram recebidos
5. Confira se as ações configuradas foram executadas

### Suporte

Se precisar de ajuda para configurar o webhook, entre em contato com o suporte do Make ou consulte a [documentação oficial](https://www.make.com/en/help/webhooks).

---

## Localização do Arquivo

O arquivo que precisa ser editado está em:
```
client/src/components/ContactModal.tsx
```

Linha 30 aproximadamente.
