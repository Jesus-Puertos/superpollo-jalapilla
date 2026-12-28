# Prompts para ChatGPT Image

> **Estado:** ya están todas menos `paquete-1`, que por ahora usa un recorte de la portada. Los originales están en `originales/chatgpt/`.

Guarda cada imagen con **el nombre exacto** en `src/assets/fotos/` (`.png`, `.jpg` o `.webp`). El sitio la usa sola, sin tocar código, y la comprime.

**Cómo lograr que todas combinen:** genera todas en la misma conversación. Empieza por la portada y pide las demás "con la misma luz, el mismo fondo y la misma cámara". Adjunta tu foto real cuando se indique, para que la comida se parezca a la que sirven. Si algo sale distinto a lo que venden, no lo uses.

## Estilo común (pega esto al final de cada prompt)

> Estilo: fotografía gastronómica realista y limpia para una app de comida. Fondo liso color blanco cálido (#F6F5F2), sin objetos decorativos. Luz natural suave desde la izquierda, sombra corta y difusa. Colores fieles, piel dorada y jugosa, textura real con imperfecciones. Sin texto, sin logotipos, sin marcas, sin manos, sin humo ni llamas.

## 1. `portada.png` (la más importante)
Vertical, 1024 × 1536. Sale en: Inicio, arriba. Adjunta: tu volante de Pollos a Domicilio.

> Un pollo rostizado grande y entero, adobado con achiote, piel dorada rojiza y brillante, sobre un plato blanco ancho. Alrededor, papas doradas, tortillas de maíz dobladas en una servilleta y un vasito de salsa roja. Cámara a 40 grados, el pollo ocupa casi todo el ancho y queda en la mitad inferior del cuadro, con espacio limpio arriba.

## 2. `costillas.png`
Horizontal, 1536 × 1024. Sale en: Inicio, Menú y Costillas. Adjunta: tu volante de Costillas a la Leña.

> Costillas de cerdo a la leña con orillas tostadas, en un plato blanco ovalado, acompañadas de arroz rojo, salsa roja en cazuelita de barro, un nopal asado, chile toreado y cebolla asada, como en la imagen adjunta. Cámara a 45 grados, plato completo y centrado para que se pueda recortar en cuadrado.

## 3. `alitas.png`
Cuadrada, 1024 × 1024. Sale en: Inicio y Menú. Adjunta: tu foto de las alitas.

> Seis alitas rostizadas bien doradas, bañadas con salsa roja como en la foto adjunta, sobre un plato blanco redondo. Cámara a 45 grados, plato completo y centrado.

## 4. `pollo-parrilla.png`
Cuadrada, 1024 × 1024. Sale en: Inicio y Menú.

> Un pollo entero abierto en mariposa y asado a la parrilla, con marcas de parrilla y orillas tostadas, sobre un plato blanco redondo. Vista desde arriba, plato completo y centrado.

## 5. `super-promocion.png`
Cuadrada, 1024 × 1024. Sale en: el bloque amarillo de Inicio y en Menú. Cambia el fondo del estilo común por amarillo liso (#FFCF33).

> Un pollo rostizado grande sobre papel estraza, una botella de refresco de cola de 1.5 litros sin etiqueta y un kilo de tortillas de maíz envueltas en papel. Los tres juntos, bien separados entre sí, vistos de frente.

## 6, 7 y 8. `paquete-1.png`, `paquete-2.png`, `paquete-3.png` (opcionales)
Cuadradas, 1024 × 1024. Genera las tres o ninguna, para que la lista se vea pareja.

> **Paquete 1:** un pollo rostizado grande con un recipiente de arroz rojo, papas doradas, ensalada de col con papa, tortillas y salsa. Vista desde arriba, todo ordenado y completo dentro del cuadro.

> **Paquete 2:** un pollo rostizado grande, una botella de refresco de cola de 1.5 litros sin etiqueta, tortillas, una bolsa transparente de papas fritas y salsa. Vista desde arriba, todo ordenado y completo dentro del cuadro.

> **Paquete 3:** un pollo rostizado grande, un recipiente de espagueti, chiles toreados, un kilo de tortillas y una bolsa transparente de papas fritas. Vista desde arriba, todo ordenado y completo dentro del cuadro.

## 9. Logotipo en alta resolución
El actual se recortó de un volante. Si el diseñador tiene el original, usa ese. Adjunta: tu volante de Costillas a la Leña. **Aquí no pegues el estilo común.**

> Redibuja fielmente solo el logotipo de la esquina superior izquierda de la imagen adjunta: el gallo superhéroe con cresta roja, puño arriba, capa azul y corazón rojo con las letras "SP", el rótulo amarillo que dice "Rosticería" y el listón rojo que dice "Súper Pollo". Conserva pose, colores, letras y proporciones. Contornos limpios, colores planos. Fondo transparente, sin nada alrededor. PNG de 1536 px de ancho.

Guárdalo como `logo.png` en la carpeta del proyecto y conviértelo:

```powershell
node -e "require('sharp')('logo.png').trim().webp({quality:90}).toFile('src/assets/logo-super-pollo.webp')"
```
