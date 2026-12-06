# 📝 Anotações da Aula 4 - A Era das IAs Generativas

- **Bootcamp:** Bradesco - Agentes de IA do Zero à Prática
- **Módulo:** [Fundamentos da IA Moderna: Machine Learning, LLMs, IA Generativa e Agentes]
- **Curso:** [Introdução à Inteligência Artificial]
- **Aula:** [A Era das IAs Generativas]
- **Data:** 05/12/2026

---

## 🎥 Vídeo / Material de Referência

<iframe width="560" height="315" src="https://www.youtube.com/embed/QLxbRoDz9E4?si=akJhJWZcebrun6h1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

---

## 🔑 Palavras-chave e Perguntas (Coluna de Tópicos)
- **Prompt Engineering:** arte de estruturar contexto, papel, restrições e exemplos (few-shot) para reduzir ambiguidade e elevar a precisão da saída.
- **Janela de Contexto:** limite máximo de tokens que o modelo consegue processar simultaneamente em uma interação.
- **Temperatura:** parâmetro que controla a criatividade/aleatoriedade da resposta (valores próximos de 0 tornam a saída mais determinística e analítica; valores maiores aumentam a variação).
- **RAG (*Retrieval-Augmented Generation*):** técnica que conecta o LLM a documentos ou bases de dados atualizadas antes de gerar a resposta, reduzindo alucinações.

---

## 📖 Notas da Aula (Área Principal)
- **1. Evolução e Arquitetura em Camadas:** 
A IA moderna funciona como uma hierarquia em que cada camada especializa a capacidade da anterior:

|Camada| O que faz na prática| Exemplo aplicado|
|--|--|--|
|Inteligência Artificial (IA) | Campo amplo de sistemas que simulam capacidades cognitivas humanas. | "Sistemas especialistas, motores de busca."|
Machine Learning (ML) | Algoritmos que aprendem padrões a partir de dados históricos sem regras fixas programadas manualmente. | "Detecção de fraude, recomendação de filmes.|
|Deep Learning (DL)| Subcampo do ML baseado em redes neurais profundas com múltiplas camadas ocultas. | "Reconhecimento facial, transcrição de áudio."|
|IA Generativa (GenAI)| "Modelos treinados para criar conteúdo inédito (texto, imagem, código, áudio) a partir de padrões aprendidos."| "ChatGPT, Gemini, Midjourney, GitHub Copilot."

- **2. Como funcionam os LLMs (Large Language Models)Os Grandes Modelos de Linguagem são a base da IA Generativa textual e operam por meio de:** 
- Arquitetura Transformer: permite processar palavras em paralelo e calcular relações de contexto a longa distância por meio do mecanismo de Atenção (Self-Attention).
- Tokenização: o texto é quebrado em unidades menores (tokens — palavras, sílabas ou símbolos) convertidas em vetores numéricos (embeddings). 
- Predição Probabilística: o modelo não "consulta um banco de respostas prontas"; ele calcula qual é o próximo token mais provável com base no contexto do prompt e nos parâmetros ajustados durante o pré-treinamento e o ajuste fino (RLHF — Aprendizado por Reforço com Feedback Humano).
> Ponto de atenção: Como a geração é probabilística, LLMs podem produzir alucinações (respostas fluentes e convincentes, mas factualmente incorretas) quando não há ancoragem em fontes externas (RAG).

- **3. Do Chatbot Passivo aos Agentes de IAA transição mais relevante da era atual é sair de modelos que apenas respondem perguntas para sistemas que executam fluxos completos:**
  - IA Generativa Tradicional (Reativa): recebe um prompt $\rightarrow$ gera uma resposta $\rightarrow$ encerra o ciclo. Depende 100% da condução humana a cada passo.Agentes de IA (Autônomos / Orientados a Objetivos): utilizam um LLM como "cérebro" de raciocínio combinado com:
  1. Planejamento: quebram uma meta complexa em subtarefas.
  2. Memória: mantêm contexto de curto prazo (janela da sessão) e longo prazo (bases vetoriais).
  3. Uso de Ferramentas (Tool Use / Function Calling): consultam APIs, bancos de dados, planilhas, navegadores ou executam código para agir no mundo real.


---

## 📌 Resumo (Síntese em 3 a 5 linhas)
> Nessa aula A Era das IAs Generativas (do módulo Fundamentos da IA Moderna: Machine Learning, LLMs, IA Generativa e Agentes), conectando os quatro pilares da trilha de forma objetiva para consulta rápida. 

---

## ✅ Próximo Passo / Revisão
- [ ] Revisar as perguntas da coluna de tópicos em 24h–48h
- [ ] Testar o exemplo prático na pasta `praticas/`