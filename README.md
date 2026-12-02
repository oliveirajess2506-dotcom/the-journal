# The Journal — Biblioteca Pessoal Viva, Estudos & Rotina 12×36

Plataforma pessoal editorial de organização, estudos, cultura, criatividade, fé e desenvolvimento intelectual construída em **Vite + React + TypeScript + Vanilla CSS**, com persistência multiusuário em nuvem via **Supabase (RLS)** e publicação automática no **GitHub Pages**.

## Identidade Visual

Paleta editorial preservada:
- Off-white: `#F5F0E9`
- Bege: `#DCCBC5`
- Malva: `#9A7079`
- Vinho: `#713E4D`
- Grafite: `#37312F`

## Módulos Integrados

1. **Início (Dashboard Editorial)**: status da escala 12×36, resumo do dia, próxima atividade, estudos previstos, cursos em andamento, hábitos, notas/observações recentes, atalhos para disciplinas, Curiosidade do Dia e Radar Cultural.
2. **Rotina Inteligente & Escala 12×36**:
   - Referência oficial: **`01/12/2026 (terça) = FOLGA`**, **`02/12/2026 (quarta) = TRABALHO`**, alternância contínua inclusive em sábados e domingos.
   - Dias de trabalho carregam programação simplificada (sem cobrar aulas da grade de folga).
   - Dias de folga carregam automaticamente a grade de Segunda a Sexta, Sábado leve (sem aulas obrigatórias) e Domingo familiar/igreja.
   - Flexibilidade total: editar horários, pular, reagendar para próxima folga, modo Dia Livre sem cobranças, preservar dias anteriores ao alterar referência futura e impressão do cronograma.
3. **Biblioteca de Conhecimento**: Moda & Indústria Fashion, História Geral, Geopolítica, Fotografia, Comunicação/Publicidade & Cultura, Francês e Inglês (+ criação ilimitada de novas disciplinas), aulas em 3 etapas (**Aprender · Observar · Praticar**), Estúdio de Idiomas com pronúncia e Estudos Interdisciplinares & Cultura Pop.
4. **Radar Cultural, Linha do Tempo Interativa & Mapa de Conexões**: publicações/museus/ferramentas reais, conexões históricas simultâneas e grafo visual interativo.
5. **Biblioteca Bíblica & Teologia**: 66 livros (ordem canônica × cronologia), referências cruzadas, fluxo **Meu Estudo** em 5 camadas separadas, comparador de traduções, dicionário bíblico, atlas histórico e referências teológicas selecionadas.
6. **Caderno de Observações, Laboratório Criativo & Projetos Pessoais**: registro com upload de imagens, moodboards/paletas e etapas de projetos.
7. **Cursos Externos & Biblioteca Pessoal**: acompanhamento de cursos e acervo pessoal de livros, filmes, séries, artigos e listas.
8. **Diário Pessoal & Arquivo**: reflexões por data, humor, energia, tarefas e busca.
9. **Revisão Inteligente & Meu Progresso**: revisões sem pressão, síntese *"O que eu aprendi até aqui?"* e visão informativa da caminhada.
10. **Pesquisa Global (`Ctrl+K`), Impressão, Backup JSON / Restauração e Exportação Markdown**.

## Scripts

```bash
npm install
npm test       # Testes automatizados da escala 12x36 e rotina inteligente
npm run lint   # Verificação oxlint
npm run build  # Validação TypeScript + build de produção (base: './')
```
