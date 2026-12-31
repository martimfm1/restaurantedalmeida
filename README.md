# Restaurante D'Almeida

Website institucional do Restaurante D'Almeida, em Oliveira de Azeméis.

## Stack
- Next.js App Router
- React + TypeScript
- Tailwind CSS v4
- Three.js (livro pop-up em 3D)
- anime.js (linha de tempo ligada ao scroll e restantes animações)
- Lucide (apenas em `/proposta`)

## Desenvolvimento
```bash
pnpm install
pnpm dev
```

## Conteúdo confirmado
- Logótipo oficial: `public/logo.png`.
- Nome: Restaurante D'Almeida.
- Morada (ficha do Google): Rua Dr. Agostinho Gomes 7, 3720-154 Oliveira de Azeméis.
- Telefone para contacto e reservas: +351 256 691 177.
- Instagram: @restaurantedalmeida_.
- A localização abre o Google Maps partilhado pelo restaurante.

## Conteúdo ainda por confirmar
- Horários.
- História e apresentação do restaurante, a recolher diretamente com o proprietário.
- Fotografias próprias do espaço e dos pratos.
- Ementa oficial e preços reais: permanecem desligados até serem fornecidos e aprovados.

## Página inicial
Abertura, a casa, assinatura, o espaço, a ementa em livro pop-up e contactos. Os textos de apresentação são uma proposta, por validar com o restaurante.
- `src/content/espaco.ts`: fotografias do restaurante. Enquanto não houver, aparecem ilustrações assinaladas como provisórias.
- `src/components/recorte.tsx`: cenas de papel recortado em SVG, animadas com anime.js.
- `src/content/ementa.ts`: pratos da ementa. **São exemplos por confirmar.** Trocar pelos reais, com preço opcional, e passar `confirmada` a `true` para retirar o aviso de ementa ilustrativa. A cena 3D espera quatro capítulos com até quatro pratos cada.
- `src/components/livro/arte.ts`: ilustrações em SVG, uma lista de camadas de papel por capítulo.
- `src/components/livro/cena.ts`: cena Three.js. Só lê o objeto `Estado`.
- `src/components/livro/livro.tsx`: o anime.js anima o `Estado` com o scroll, e trata do texto e da navegação.
- Sem WebGL a ementa aparece em lista. Com movimento reduzido, o livro muda de capítulo sem animação.
- `public/marca.svg` é o logótipo vetorizado a partir de `public/logo.png`.

## Demonstração anterior (`/proposta`)
- A secção Ementa usa conteúdos e preços fictícios, assinalados na própria interface.
- As imagens dos pratos são ilustrações SVG originais e conceptuais, não fotografias do restaurante.
- A página inclui animações subtis e filtros por categoria, com respeito pela preferência por movimento reduzido.
- A proposta está marcada como conceptual e configurada com `noindex, nofollow` enquanto aguarda validação.
- Substituir os exemplos por informação e fotografias autorizadas pelo proprietário antes de qualquer publicação oficial.

O website evita apresentar conteúdo por confirmar como se fosse factual. O contacto telefónico e a localização são os principais caminhos de conversão.

## SEO e motores de IA
- `src/content/restaurant.ts`: nome, morada e telefone. Alimenta o texto, os metadados, o JSON-LD e o `llms.txt`.
- `src/content/perguntas.ts`: perguntas frequentes visíveis na página e nos dados estruturados.
- `src/content/dados-estruturados.ts`: a ementa só entra quando `confirmada` for `true` em `ementa.ts`.
- O endereço público vem do domínio de produção no Vercel. Para o fixar à mão, definir `NEXT_PUBLIC_SITE_URL`.
- Quando houver horário confirmado, acrescentá-lo às perguntas e ao JSON-LD (`openingHoursSpecification`).
