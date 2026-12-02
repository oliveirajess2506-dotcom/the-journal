# The Journal

Diário editorial pessoal, planejador diário, rastreador de hábitos e calendário de **escala 12×36** com arquitetura multiusuário em nuvem via **Supabase** e publicação automática no **GitHub Pages**.

## Principais Recursos

- **Diário Editorial do Dia**: Escrita livre, título do dia, gratidão, anotações do plantão ou descanso, humor, nível de energia e marcação de favoritos.
- **Escala 12×36 Integrada**:
  - Regra padrão oficial: **`01/12/2026 = FOLGA`** (`02/12/2026 = PLANTÃO`, `03/12/2026 = FOLGA`, alternando com matemática civil em UTC imune a fuso horário e anos bissextos).
  - Calendário mensal completo com resumo de plantões, folgas, horas previstas e ajustes pontuais (trocas de plantão, férias).
- **Intenções & Tarefas Diárias**: Checklist com prioridade e barra de progresso por data.
- **Hábitos Adaptados ao 12×36**: Crie hábitos para *Todos os dias*, *Apenas Folgas* ou *Apenas Plantões* com acompanhamento dos últimos 14 dias.
- **Arquivo, Busca & Backup**: Filtre por texto, humor, favoritos ou tipo de dia e exporte em `.md` ou `.json`.
- **Arquitetura Multiusuário em Nuvem (Supabase + RLS)**:
  - Isolamento completo por usuário via Row Level Security (`supabase/schema.sql`).
  - Funciona também em **Modo Local** quando as variáveis do Supabase não estiverem definidas, com opção de migrar registros locais após o login.

## Stack

- **Vite + React + TypeScript + Vanilla CSS**
- **Supabase** (`@supabase/supabase-js` + PostgreSQL RLS)
- **Vitest** para testes automatizados da escala 12×36
- **GitHub Actions + GitHub Pages** (`.github/workflows/deploy.yml` com `base: './'`)

## Desenvolvimento Local

```bash
npm install
cp .env.example .env.local
# Preencha VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY no .env.local (opcional para modo local)
npm run dev
```

## Scripts

- `npm run dev` — inicia o servidor de desenvolvimento
- `npm test` — executa os testes da escala 12×36
- `npm run build` — valida TypeScript e gera o bundle de produção em `dist/`
- `npm run lint` — executa o linter
