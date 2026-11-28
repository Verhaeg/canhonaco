<div align="center">

# Canhonaço

Duelo de artilharia no navegador, com física de projéteis de verdade.

**[▶ Jogar agora](https://verhaeg.github.io/canhonaco/)**

</div>

Dois canhões, um morro no meio e o vento mudando a cada turno. Mire, carregue a força e acerte o outro antes que ele acerte você. Cada explosão abre uma cratera, e um canhão sem chão embaixo cai no buraco.

## Como jogar

| Ação | Teclado | Toque / mouse |
| --- | --- | --- |
| Ângulo | ↑ ↓ ou ← → (Shift para ajuste fino) | arraste na horizontal perto do canhão, ou o controle de ângulo |
| Força e tiro | segure **Espaço**, solte para atirar | segure o botão, solte para atirar |
| Continuar / próxima fase | Enter | botão Continuar |
| Menu de modos | Esc | botão Trocar modo |

A força carrega enquanto você segura; cheia, o tiro sai sozinho. O anel branco na barra marca a força do seu tiro anterior.

## Modos

**Campanha contra o computador:** cinco fases, cada vez mais difíceis. A pontuação final é a vida total que você perdeu; quanto menos, melhor, e o recorde fica salvo no navegador. Se perder uma fase, você tenta de novo, mas a vida perdida na tentativa continua contando.

| Fase | Sua vida | Inimigos (100 HP cada) |
| --- | --- | --- |
| 1 | 100 | 1 CPU fácil |
| 2 | 100 | 1 CPU médio |
| 3 | 150 | 2 CPUs fáceis |
| 4 | 250 | 2 CPUs médios |
| 5 | 300 | 1 CPU difícil |

A CPU calcula a mira com a mesma física do jogo e erra de propósito; a dificuldade define o tamanho do erro e o quanto ela corrige a cada tiro.

**2 jogadores:** vocês revezam o mesmo teclado ou a mesma tela, com placar de vitórias.

## Instalar como app

O Canhonaço é um PWA: depois de instalado abre em tela cheia e funciona offline.

- **Chrome / Edge (computador ou Android):** ícone de instalar na barra de endereço, ou menu ⋮ → Instalar app.
- **Safari no iPhone/iPad:** Compartilhar → Adicionar à Tela de Início.
- **Safari no Mac:** Arquivo → Adicionar ao Dock.

## Física

Toda a balística fica em [`physics.js`](physics.js) e é a mesma usada pelo tiro, pelos detritos das explosões e pela mira do computador.

- **Gravidade e arrasto quadrático:** por causa da resistência do ar, o tiro mais longo sai a uns 40°, não a 45°.
- **Vento como velocidade do ar:** o arrasto age sobre a velocidade relativa ao ar, então o vento pesa mais em tiros lentos e altos.
- **Passo de tempo fixo (1/120 s):** o resultado não depende da taxa de quadros.
- **Colisão varrida pixel a pixel:** nem um tiro de força máxima atravessa uma parede fina.
- **Terreno destrutível:** uma máscara de pixels que as explosões escavam; quedas longas causam dano.

## Rodar localmente

Não tem build nem dependências: abra `index.html` no navegador.

```sh
node test.js   # confere a física: alcance, vento, ângulo ótimo, simetria e colisão
```
