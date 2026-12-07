# Sistemas de Tutoria Inteligente (STI)

## 1. Descrição Conceitual e Técnica

Um **Sistema de Tutoria Inteligente (STI)** — do inglês *Intelligent Tutoring System (ITS)* — é um sistema computacional baseado em Inteligência Artificial (IA) projetado para oferecer instrução personalizada e feedback adaptativo a estudantes, simulando a atuação de um tutor humano.

Diferente de Ambientes Virtuais de Aprendizagem (AVA/LMS) tradicionais, que entregam o mesmo conteúdo de forma estática, um STI modela o conhecimento do domínio, acompanha o estado cognitivo do estudante em tempo real e adapta o ritmo, a dificuldade e as estratégias pedagógicas de acordo com as necessidades individuais.

### Arquitetura Clássica de um STI

Tecnicamente, a literatura clássica divide um STI em **quatro módulos principais**:

1. **Modelo do Domínio (ou Especialista):** armazena o conhecimento da área ensinada (conceitos, regras, procedimentos, soluções esperadas e erros comuns).
2. **Modelo do Estudante:** representa o estado atual de aprendizagem do aluno — o que ele já domina, suas lacunas, histórico de interações, padrões de erro e preferências.
3. **Modelo Pedagógico (ou Tutor):** é o "cérebro" didático do sistema. Decide *o quê*, *quando* e *como* ensinar, escolhendo explicações, exercícios, dicas e intervenções com base nos modelos do domínio e do estudante.
4. **Modelo de Interface:** gerencia a comunicação entre o sistema e o estudante (interface gráfica, chat conversacional, simuladores, editores de código, voz, etc.).

---

## 2. Tipos de STI

Os STIs podem ser classificados segundo a abordagem técnica e interativa adotada:

- **Baseados em Regras / Rastreamento de Modelo (*Model-Tracing Tutors*):** comparam cada passo do estudante com regras de produção do domínio. Se o aluno erra uma etapa, o sistema identifica qual regra falhou e oferece feedback específico.
- **Baseados em Restrições (*Constraint-Based Modeling - CBM*):** em vez de mapear todos os caminhos possíveis, verificam se a solução do estudante viola restrições fundamentais do domínio.
- **Conversacionais (Baseados em Diálogo):** utilizam Processamento de Linguagem Natural (PLN) e Modelos de Linguagem (LLMs) para conduzir o aprendizado por meio de diálogo aberto.
- **Baseados em Simulação e Jogos Sérios:** colocam o estudante em ambientes interativos ou laboratórios virtuais, avaliando decisões tomadas em cenários práticos.
- **Sistemas Multiagente Pedagógicos:** utilizam múltiplos agentes especializados (ex.: agente tutor, agente avaliador, agente motivacional) que colaboram para apoiar o estudante.

---

## 3. Níveis de Classificação (Maturidade e Adaptação)

Do ponto de vista de sofisticação e autonomia adaptativa, um STI pode ser classificado em níveis:

1. **Nível 1 – Feedback Imediato e Dicas Fixas:** corrige respostas em tempo real e exibe dicas pré-programadas, sem alterar a sequência do conteúdo.
2. **Nível 2 – Adaptação de Conteúdo e Dificuldade:** ajusta automaticamente o nível dos exercícios e recomenda revisões com base no desempenho recente.
3. **Nível 3 – Modelagem Cognitiva Profunda:** constrói um perfil detalhado do conhecimento do aluno (ex.: *Bayesian Knowledge Tracing*), prevê dificuldades futuras e personaliza o caminho de aprendizagem.
4. **Nível 4 – Tutoria Generativa e Multimodal:** combina modelagem do estudante com IA generativa (LLMs), permitindo diálogo natural, análise de código/texto livre, explicações sob medida e interação por múltiplos meios (texto, áudio, imagem).

---

## 4. Principais Estratégias de Ensino Utilizadas

No desenvolvimento do Módulo Pedagógico, costumam-se implementar estratégias consagradas da pedagogia e da ciência cognitiva:

- **Método Socrático:** o tutor evita entregar a resposta pronta e formula perguntas orientadoras para que o próprio estudante descubra o raciocínio ou identifique o erro.
- **Scaffolding (Andaime Cognitivo):** oferece suporte intenso no início de um tema novo e reduz gradualmente a ajuda à medida que o estudante ganha autonomia.
- **Dicas Graduais (*Hinting*):** libera pistas em níveis crescentes de especificidade (da dica conceitual até uma orientação prática), preservando o esforço produtivo do aluno.
- **Mastery Learning (Aprendizagem para o Domínio):** só avança para o próximo tópico quando o estudante demonstra domínio mínimo no conceito atual.
- **Feedback Imediato e Formativo:** aponta o erro logo após a ação, explicando *por que* ocorreu e como corrigi-lo, sem caráter punitivo.
- **Aprendizagem Baseada em Problemas (PBL):** apresenta desafios reais ou contextualizados para que o estudante construa o conhecimento enquanto resolve o problema.
- **Repetição Espaçada:** agenda revisões de conceitos em intervalos crescentes para fortalecer a retenção na memória de longo prazo.

---

## 5. Paradigmas de Programação Aplicados

O desenvolvimento de um STI costuma combinar diferentes paradigmas conforme o módulo:

- **Orientação a Objetos (POO):** amplamente usada para estruturar os módulos do sistema (entidades como `Estudante`, `Domínio`, `Sessão`, `EstratégiaPedagógica`) com boa manutenibilidade.
- **Programação Lógica e Baseada em Regras:** ideal para representar conhecimento formal, inferências e diagnóstico de erros no Modelo do Domínio e do Estudante.
- **Programação Funcional:** útil em pipelines de processamento de dados, transformações de estado imutáveis e orquestração de fluxos de IA.
- **Programação Orientada a Eventos:** aplicada na captura de interações do estudante na interface (cliques, submissões, tempo de resposta) para disparo de feedback em tempo real.
- **Arquitetura Orientada a Agentes (AOA):** empregada em STIs modernos que operam com agentes autônomos capazes de planejar, usar ferramentas e manter memória de contexto.

---

## 6. Linguagens, Tecnologias e Recursos Digitais

### Linguagens de Programação
- **Python:** principal linguagem para IA, Ciência de Dados, PLN, integração com LLMs e backends de tutoria.
- **JavaScript / TypeScript:** essenciais para interfaces web interativas, editores no navegador e backends Node.js.
- **Java / C#:** utilizadas em sistemas corporativos, plataformas educacionais robustas e ferramentas acadêmicas tradicionais.
- **Prolog / CLIPS:** linguagens clássicas para sistemas especialistas e motores de inferência baseados em regras.

### Tecnologias e Frameworks de IA
- **LLMs e Orquestração:** modelos de linguagem (via APIs ou locais) combinados com frameworks como *LangChain*, *LangGraph* ou SDKs de agentes.
- **RAG (*Retrieval-Augmented Generation*):** recuperação de material didático confiável (apostilas, documentações, ementas) em bancos vetoriais para evitar alucinações.
- **Machine Learning e Psicometria Computacional:** bibliotecas como *scikit-learn*, *PyTorch* e modelos como *Bayesian Knowledge Tracing (BKT)* e *Item Response Theory (IRT)*.

### Recursos Digitais e Infraestrutura
- **Bancos de Dados:** relacionais (PostgreSQL) para histórico do aluno; vetoriais (pgvector, Chroma, Pinecone) para busca semântica de conteúdo.
- **Padrões Educacionais:** integração com LMS via **LTI** (*Learning Tools Interoperability*) e rastreamento de eventos via **xAPI** (*Experience API*).
- **Interfaces Interativas:** chats conversacionais, *sandboxes* de execução de código, quadros brancos digitais e simuladores web.

---

## 7. Referências (ABNT)

ALVES, L. M.; VICCARI, R. M. Sistemas Tutores Inteligentes: uma abordagem baseada em agentes. **Revista Brasileira de Informática na Educação**, Porto Alegre, v. 10, n. 2, p. 45-58, 2002.

GIRAFFA, L. M. M.; VICCARI, R. M. Sistemas Tutores Inteligentes: aspectos pedagógicos e computacionais. In: **Simpósio Brasileiro de Informática na Educação (SBIE)**. Anais [...]. Porto Alegre: SBC, 1998.

SLEEMAN, D.; BROWN, J. S. (org.). **Intelligent Tutoring Systems**. London: Academic Press, 1982.

VANLEHN, K. The relative effectiveness of human tutoring, intelligent tutoring systems, and other tutoring systems. **Educational Psychologist**, Philadelphia, v. 46, n. 4, p. 197-221, 2011.

WOOLF, B. P. **Building Intelligent Interactive Tutors**: student-centered strategies for revolutionizing e-learning. Burlington: Morgan Kaufmann, 2009.
