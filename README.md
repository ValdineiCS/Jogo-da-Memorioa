# 🧠 Jogo da Memória — Linguagens de Programação

Projeto desenvolvido em **HTML, CSS e JavaScript puro**, com foco em **lógica, controle de estado e escalabilidade**, e não apenas em aparência.

Este jogo faz parte do meu portfólio como desenvolvedor front-end em transição de carreira.

---

## 🎯 Objetivo do Projeto

Criar um jogo da memória que demonstrasse:

* Controle claro de estado do jogo
* Separação de responsabilidades mesmo sem frameworks
* Regras de negócio bem definidas
* Facilidade de expansão (novas dificuldades, novas cartas)
* Pensamento voltado à experiência do usuário

O foco não foi apenas "fazer funcionar", mas **fazer de forma organizada e explicável**.

---

## 🕹️ Como Funciona

* O jogador deve encontrar pares de linguagens de programação
* Cada carta contém:

  * Nome da linguagem
  * Principal área de uso
* O jogo contabiliza:

  * Tempo total
  * Número de tentativas

Ao final da partida:

* O tempo é interrompido
* É exibido o resumo educativo da primeira linguagem encontrada
* O melhor desempenho é salvo no `localStorage`

---

## ⚙️ Dificuldades

O jogo possui dois níveis, definidos por configuração:

### Normal

* 8 pares de cartas
* Tempo maior para erro (800ms)
* Grid 4x4

### Difícil

* 12 pares de cartas
* Tempo menor para erro (400ms)
* Grid expandido automaticamente

Toda a lógica de dificuldade é centralizada em um único objeto de configuração, facilitando manutenção e expansão.

---

## 🧠 Decisões Técnicas Importantes

### Controle de Estado

O jogo utiliza variáveis específicas para evitar estados inválidos:

* `firstCard` e `secondCard` → controle de comparação
* `lockBoard` → evita múltiplos cliques simultâneos
* `matchedPairs` → identifica fim de jogo

Isso garante previsibilidade e evita bugs comuns em jogos de clique rápido.

---

### Escalabilidade

As regras do jogo são definidas em um objeto `GAME_CONFIG`, permitindo:

* Adicionar novas dificuldades sem alterar a lógica principal
* Alterar número de cartas, tempo e layout facilmente

Exemplo de expansão futura:

* Modo "Insano" com mais pares
* Cartas que se fecham automaticamente

---

### Persistência

O melhor desempenho do jogador é salvo usando `localStorage`, considerando:

* Menor tempo
* Menor número de tentativas em caso de empate

Isso adiciona uma camada de produto ao projeto, indo além do funcionamento básico.

---

## 🧪 Tecnologias Utilizadas

* HTML5
* CSS3 (Grid e Transforms)
* JavaScript (DOM, Events, LocalStorage)

Sem uso de frameworks, propositalmente, para demonstrar domínio dos fundamentos.

---

Desenvolvido por **Valdinei**

> Projeto criado com foco em aprendizado real, clareza de código e evolução como desenvolvedor front-end.
