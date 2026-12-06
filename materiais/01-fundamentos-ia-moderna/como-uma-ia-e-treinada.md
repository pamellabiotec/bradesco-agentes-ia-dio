# 📝 Anotações da aula 2 - Como uma Inteligencia Artificial é treinada e o que são LLMs

- **Bootcamp:** Bradesco - Agentes de IA do Zero à Prática
- **Módulo:** [Fundamentos da IA Moderna: Machine Learning, LLMs, IA Generativa e Agentes]
- **Curso:** [Introdução à Inteligência Artificial]
- **Aula:** [Como uma Inteligencia Artificial é treinada e o que são LLMs]
- **Data:** 04/12/2026

---

## 🎥 Vídeo / Material de Referência
> *(Opcional: cole aqui o link da aula ou o `<iframe>` do YouTube)*

---

## 🔑 Palavras-chave e Perguntas (Coluna de Tópicos)
- Qual é a diferença entre inteligência artificial e machine learning?
- O que é LLMs?
- Palavra-chave 1: Paradigmas de treinamento de IA;
- Palavra-chave 2: Modelo matemático;

---

## 📖 Notas da Aula (Área Principal)
- **Ponto 1:** O treinamento de uma Inteligência Artificial consiste em alimentar um modelo matemático com grandes volumes de dados para que ele identifique padrões e aprenda a realizar tarefas — como classificar, prever ou gerar conteúdo — sem depender de regras fixas programadas manualmente. Durante esse processo, o modelo faz previsões iniciais (*forward pass*), mede o tamanho do erro por meio de uma **função de perda** e ajusta seus parâmetros internos (**pesos**) na direção que reduz essa falha por meio de **retropropagação** (*backpropagation*) e algoritmos de otimização, repetindo o ciclo até alcançar boa capacidade de generalização em dados inéditos.

- **Ponto 2:** Em modelos modernos e generativos, esse ciclo costuma ser complementado por etapas de validação e pós-treinamento (como ajuste fino e alinhamento com feedback) para refinar a precisão, o estilo e a segurança das respostas. A escolha da estratégia depende do tipo de dado e do objetivo do sistema.

  ### Paradigmas de treinamento de IA

  1. **Aprendizado Supervisionado:** O modelo é treinado com pares de dados de entrada e respostas corretas (rótulos), aprendendo a mapear exemplos conhecidos para prever ou classificar novos casos.
  2. **Aprendizado Não Supervisionado:** O modelo recebe dados sem rótulos e busca por conta própria estruturas ocultas, agrupamentos (*clustering*), padrões ou anomalias.
  3. **Aprendizado Autossupervisionado:** O próprio conjunto de dados gera sinais de supervisão automáticos — como prever a próxima palavra de um texto ou reconstruir partes ocultas —, sendo a base do pré-treino de grandes modelos de linguagem (LLMs).
  4. **Aprendizado por Reforço:** Um agente aprende por tentativa e erro ao interagir com um ambiente, ajustando suas decisões para maximizar recompensas e minimizar penalidades ao longo do tempo.

---

## 📌 Resumo (Síntese em 3 a 5 linhas)

> O treinamento de uma IA consiste em alimentar um modelo matemático com dados para que ele identifique padrões, faça previsões (forward pass), meça o erro pela função de perda e ajuste seus pesos internos via retropropagação e otimização até generalizar bem em novos dados. 

---

## ✅ Próximo Passo / Revisão
- [ ] Revisar as perguntas da coluna de tópicos da Aula 1: [Como a Inteligência Artificial Nasceu](./01-fundamentos-ia-moderna/como-a-ia-nasceu.md)
- [ ] Próxima aula 3: [Entendendo Deep Learning](./01-fundamentos-ia-moderna/entendendo-deep-learning.md)