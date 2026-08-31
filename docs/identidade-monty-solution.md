# Identidade de Marca & Diretrizes Visuais — Monty Solution

**Monty Solution · Renovação & Inovação**  
Maputo, Moçambique

---

## 1. Visão Geral e Posicionamento de Marca

A **Monty Solution** posiciona-se no mercado moçambicano como uma referência de excelência no fabrico de mobiliário de alto padrão, design de interiores e renovação de ambientes residenciais e corporativos.

Sob o lema **"Renovação & Inovação"**, a marca alia a mestria do artesanato de carpintaria e estofaria à precisão do design contemporâneo. O foco central está na criação de peças ergonómicas, duráveis e esteticamente arrojadas, personalizadas de acordo com as necessidades e dimensões exatas dos clientes em Maputo e arredores.

```
                  ┌─────────────────────────────────────┐
                  │           MONTY SOLUTION            │
                  │        Renovação & Inovação         │
                  └──────────────────┬──────────────────┘
                                     │
           ┌─────────────────────────┼─────────────────────────┐
           ▼                         ▼                         ▼
   PRODUÇÃO SOB MEDIDA       FOCO EM SOFÁS & CAMAS     DESIGN & TRANSFORMAÇÃO
  Artesanato de precisão    Ergonomia e durabilidade    Renovação contemporânea
```

---

## 2. Paleta Cromática (Dark Luxury & Neon Tech)

A identidade visual da Monty Solution é construída sobre uma base **Dark Luxury** com contrastes futuristas em **Azul Elétrico / Ciano Neon**, equilibrada por tons quentes de **madeira nobre** e neutros sofisticados.

| Função do Token | Cor / HEX | Variável CSS | Descrição e Aplicação |
| :--- | :--- | :--- | :--- |
| **Fundo Principal (Dark Luxury)** | `#0a0b10` | `--color-background` | Fundo principal da aplicação; tom escuro profundo que valoriza fotografias e elementos iluminados. |
| **Superfície de Cartão** | `#12141d` | `--color-card` | Fundo de cartões, modais, caixas de diálogo e blocos de conteúdo com elevação visual. |
| **Superfície Muted** | `#181b26` | `--color-muted` | Painéis secundários, cabeçalhos de tabelas e botões neutros de interface. |
| **Bordas e Divisores** | `#222638` | `--color-border` | Linhas de divisão, contornos de inputs e molduras discretas com baixo contraste. |
| **Primária Neon (Cyan / Blue)** | `#00b4ff` | `--color-primary` | Cor de destaque da marca, botões de ação principal (CTAs), ícones ativos e badges. |
| **Ciano Vibrante / Glow** | `#38bdf8` | `--color-primary-glow` | Efeitos de hover, brilhos luminosos (glow) e ênfases no cabeçalho do hero. |
| **Acento Quente (Madeira Nobre)**| `#c89b65` | `--color-accent-wood` | Detalhes artesanais, amostras de acabamento e referências à marcenaria clássica. |
| **Texto Principal (Alto Contraste)**| `#f3f4f8` | `--color-foreground` | Tipografia de leitura prioritária, títulos e textos sobre fundos escuros. |
| **Texto Secundário (Muted)** | `#9499ad` | `--color-muted-foreground` | Subtítulos, legendas descritivas, kickers técnicos e parágrafos de apoio. |

### Efeitos de Luz e Neon

- **Neon Glow Button**: `box-shadow: 0 0 15px rgba(0, 180, 255, 0.4);`
- **Neon Glow Hover**: `box-shadow: 0 0 25px rgba(0, 180, 255, 0.6); transform: translateY(-2px);`
- **Vidro Fosco (Glassmorphism)**: `background: rgba(255, 255, 255, 0.08); backdrop-filter: blur(12px);`

---

## 3. Tipografia Institucional

O sistema tipográfico foi estruturado para transmitir modernidade, solidez e precisão técnica.

```
       Space Grotesk                  Inter                   JetBrains Mono
   [ TÍTULOS & IMPACTO ]      [ CORPO DE TEXTO & UI ]     [ SPECS, PREÇOS & LABELS ]
      Renovação & Inovação        Conforto supremo com        48.000 Mt · MAPUTO
                                almofadas de alta densidade
```

### Hierarquia Tipográfica

1. **Space Grotesk** (`heading-font`):
   - **Uso**: Logótipo, títulos de secção (`.section-title`), títulos de produtos e chamadas promocionais de grande impacto.
   - **Personalidade**: Moderna, arrojada, geométrica e com personalidade tecnológica.
   - **Pesos**: 600 (Semi-Bold), 700 (Bold).

2. **Inter** (`var(--font-sans)`):
   - **Uso**: Corpo de texto geral, parágrafos descritivos, itens de navegação, formulários e textos de apoio.
   - **Personalidade**: Extremamente legível, equilibrada, neutra e amigável em telas de qualquer resolução.
   - **Pesos**: 400 (Regular), 500 (Medium), 600 (Semi-Bold).

3. **JetBrains Mono** (`mono`):
   - **Uso**: Kickers (`.kicker`), preços de produtos (ex: `48.000 Mt`), especificações técnicas, números de etapas (`01`, `02`, `03`) e dados de contacto.
   - **Personalidade**: Técnica, precisa, remetendo a projetos de arquitetura e marcenaria milimétrica.
   - **Pesos**: 500 (Medium), 700 (Bold).

---

## 4. Elementos Visuais e Identidade Gráfica

A identidade gráfica da Monty Solution é composta por quatro pilares essenciais:

1. **Emblema Hexagonal (Hexagon Sofa Emblem)**:
   - A forma geométrica do hexágono simboliza estabilidade estrutural, engenharia e modernidade, conjugando o desenho técnico de uma peça de mobiliário com inovação.
   - Utilizado no logótipo do cabeçalho, rodapé e como ícone de destaque dos serviços.

2. **Estética Dark Luxury**:
   - Contrastes altos entre fundos negros/azulados e detalhes brilhantes que evocam sofisticação de showroom noturno.
   - Proporciona o cenário perfeito para fazer sobressair as cores e texturas das fotografias de mobiliário.

3. **Glow Ciano e Efeitos Tecnológicos**:
   - Linhas e botões com emanação luminosa sutil que reforçam o pilar "Inovação" do slogan da empresa.

4. **Componentes Interativos de Showroom**:
   - **Antes & Depois (Slider Interativo)**: Permite ao utilizador comparar visualmente a transformação de um espaço após intervenção da Monty Solution.
   - **Paleta de Acabamentos**: Mostrador de amostras têxteis (veludos, linhos, couro sintético) para visualização rápida da personalização.

---

## 5. Foco Central de Mercado & Especialização

A Monty Solution divide a sua atuação em quatro áreas estratégicas de produção:

### 🛋️ 1. Produção de Sofás de Alto Padrão (Core Business)
- Sofás modulares em L com chaise-longue ergonómica.
- Conjuntos completos para salas de estar (configurações 3+2+1 e 3+2 lugares).
- Sofás retos e cadeirões com tecidos selecionados (veludo aveludado, linho nobre, napa e tecidos antimanchas).
- Estruturas reforçadas em madeira tratada e espumas ortopédicas de alta densidade.

### 🛏️ 2. Camas & Mobiliário de Quarto (Core Business)
- Camas de casal clássicas em madeira maciça com cabeceiras trabalhadas.
- Camas estofadas contemporâneas estilo King e Queen Size.
- Mesas de cabeceira integradas e roupeiros por medida.

### 🏢 3. Mobiliário de Escritório & Home Office
- Mesas executivas e secretárias para ambientes corporativos e home office.
- Estantes completas integradas com painéis ripados e iluminação LED embutida.
- Soluções de organização sob medida para empresas e consultórios.

### 📐 4. Fabricação por Medida & Renovação de Espaços
- Levantamento de medidas no local e consultoria personalizada.
- Projetos 3D e assessoria na seleção de acabamentos e materiais.
- Re-estofamento profissional e restauro de móveis premium.

---

## 6. Dados Oficiais de Contacto & Localização

Para suporte comercial, orçamentos e agendamento de consultas técnicas:

- **WhatsApp Comercial Principal**: `+258 84 490 7372`
- **Linha Telefónica Direta 1**: `862 500 450`
- **Linha Telefónica Direta 2**: `856 818 173`
- **Localização / Sede**: Maputo, Moçambique
- **Área de Atuação**: Maputo Cidade, Matola e províncias vizinhas (com serviços de entrega e montagem no local).
