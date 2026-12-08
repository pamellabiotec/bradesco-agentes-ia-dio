# System Design: PaaS com IA e Integração com STI

![Arquitetura PaaS com IA](./paas-architecture.jpg)

## 1. Descrição Conceitual

Uma **PaaS com Inteligência Artificial (AI-Native Platform as a Service)** é uma plataforma em nuvem que abstrai o provisionamento de infraestrutura, *build*, *deploy*, escalabilidade e observabilidade de aplicações, oferecendo nativamente **serviços de IA** (roteamento de LLMs, RAG, execução de agentes, *sandboxes* isolados e *LLMOps*) como blocos prontos para desenvolvedores.

Neste projeto prático de *System Design*, a plataforma é projetada com **arquitetura desacoplada e orientada a eventos**, permitindo que ela funcione como uma PaaS completa para aplicações com IA **e**, ao mesmo tempo, possa ser **integrada a um Sistema de Tutoria Inteligente (STI)** — seja em desenvolvimento conjunto ou em uma fase posterior.

### Como a PaaS se conecta ao STI
- **Sandbox Educacional sob Demanda:** o STI solicita à PaaS ambientes efêmeros e isolados (ex.: containers com Python, Node.js ou Java) para que estudantes executem código e desafios práticos com segurança.
- **AI Gateway Compartilhado:** tanto aplicações da PaaS quanto o módulo pedagógico do STI consomem modelos de linguagem por um único gateway com controle de cotas, *fallback*, cache semântico e auditoria de custos.
- **Telemetria como Sinal Pedagógico:** erros de *build*, exceções de runtime e métricas de uso capturados pela camada de observabilidade alimentam o **Modelo do Estudante** do STI em tempo real.

---

## 2. Arquitetura Técnica (Camadas e Zonas de Rede)

A arquitetura segue o princípio de **segmentação por zonas de confiança** (*Zero Trust*):

### Zona 1 — Public (`Ingress` e Firewall)
- **Caddy / Envoy:** ponto único de entrada com terminação TLS automática, proteção WAF (ex.: Coraza), proteção contra DDoS na borda e roteamento de domínios por *tenant*.

### Zona 2 — Private (`Workloads` da PaaS)
- **API Gateway (Kong):** autenticação (JWT/OAuth2), validação de contratos OpenAPI, *rate limiting* por usuário/projeto e roteamento interno.
- **Orquestrador PaaS (Control Plane):** gerencia ciclo de vida de projetos, namespaces, quotas de CPU/RAM/GPU e comunicação com a API do Kubernetes.
- **Build & Deploy:** pipeline automatizado que transforma repositórios Git em imagens OCI seguras (ex.: Kaniko / Buildpacks) sem privilégios de `root`.
- **AI Gateway:** camada unificada para chamadas a LLMs (locais ou via API), aplicando *guardrails*, *fallback* entre provedores, controle de tokens e cache.
- **Barramento de Eventos (Kafka / NATS):** espinha dorsal assíncrona que transporta eventos de deploy, logs de execução, métricas de uso e eventos pedagógicos.

### Zona 2.1 — Sandbox & STI (Execução Isolada e Supervisão Docente)
- **Painel Docente & Supervisão:** interface de atuação do **Professor / Supervisor do STI**, onde são definidas regras pedagógicas, rubricas de avaliação, curadoria de materiais para o RAG (`Qdrant / pgvector`), ajustes de *prompts*/*guardrails* no `AI Gateway` e intervenções manuais quando o aluno precisa de apoio humano.
- **Runner / Agente STI:** segmento isolado para execução de código não confiável de estudantes ou agentes autônomos, usando *runtimes* reforçados (gVisor ou Firecracker).
- **Integração STI (LTI / xAPI / Webhooks):** expõe endpoints e eventos padronizados para conectar o **Modelo Pedagógico** e o **Modelo do Estudante** do STI diretamente aos eventos da PaaS.

### Zona 3 — Isolated (Persistência sem Rota Externa)
- **PostgreSQL:** armazenamento transacional de *tenants*, usuários, deploys, permissões (RBAC) e, quando integrado ao STI, histórico de sessões e progresso.
- **Qdrant / pgvector:** banco vetorial para indexação de documentações, bases de conhecimento e recuperação semântica (RAG).

### Zona 4 — Dados e IA (Lakehouse e MLOps)
- **Debezium (CDC):** captura alterações do banco transacional em tempo real sem impactar a latência da aplicação.
- **Apache Iceberg (sobre MinIO/S3):** armazena grandes volumes de logs, traces e datasets de treinamento/avaliação em formato aberto.
- **Eval & MLOps:** pipelines de avaliação contínua de prompts, modelos e qualidade das respostas do tutor/agentes.

### Zona 5 — Observabilidade, LLMOps e SRE
- **OpenTelemetry + OTel Collector:** instrumentação padronizada em todas as camadas (traces, métricas e logs estruturados em JSON).
- **OpenObserve (ou stack Grafana/Loki/Tempo):** consolidação de telemetria, SLOs, alertas e monitoramento de custo/latência de LLMs.
- **Agente SRE / IA:** consome alertas e logs via CLI ou MCP (*Model Context Protocol*), consulta *runbooks* e sugere diagnósticos.
- **Humano no Circuito (*Human-in-the-Loop* — SRE / Supervisor STI):** o engenheiro de confiabilidade ou o professor/supervisor do STI acompanha os alertas, métricas de aprendizado e avaliações (`Eval & MLOps`), aprovando ações críticas ou intervindo pedagogicamente.

---

## 3. Paradigmas de Programação Aplicados

| Paradigma | Onde é aplicado na PaaS + STI | Benefício Principal |
|---|---|---|
| **Orientação a Objetos (POO)** | Domínio do Control Plane, entidades (`Tenant`, `Deploy`, `Sandbox`, `SessãoSTI`) | Organização modular e fácil manutenção |
| **Programação Orientada a Eventos (EDA)** | Fluxos de build, deploy, telemetria e disparo de feedback no STI via Kafka/NATS | Desacoplamento e alta escalabilidade |
| **Programação Declarativa / IaC** | Manifestos Kubernetes, Terraform, políticas de rede e pipelines | Reprodutibilidade e controle de estado |
| **Programação Funcional** | Pipelines de transformação de dados, RAG e processamento de fluxos assíncronos | Previsibilidade e ausência de efeitos colaterais |
| **Arquitetura Orientada a Agentes (AOA)** | Agente SRE na observabilidade e Agente Tutor na camada STI | Autonomia controlada com uso de ferramentas (MCP/CLI) |

---

## 4. Tecnologias e Recursos Digitais

### Linguagens de Programação
- **Go:** ideal para o Orquestrador PaaS, operadores Kubernetes e CLIs por sua performance, concorrência leve e binários estáticos.
- **Python (FastAPI):** padrão para o AI Gateway, pipelines de RAG, avaliação de modelos e backend do STI.
- **TypeScript / Node.js:** usado no painel web da PaaS, interface do estudante e integrações de API.

### Infraestrutura e Orquestração
- **Containers e Runtime:** Docker/OCI, Kubernetes (K3s ou EKS/GKE), **gVisor** ou **Firecracker** para isolamento de sandboxes.
- **Rede e Segurança:** Caddy, WAF Coraza, Kong API Gateway, Network Policies (Zero Trust).
- **Mensageria e Dados:** Apache Kafka ou NATS JetStream, PostgreSQL, pgvector/Qdrant, MinIO (S3 compatível), Debezium e Apache Iceberg.

### Inteligência Artificial e Padrões Educacionais
- **IA e Agentes:** Modelos LLM (OpenAI, Gemini, Anthropic ou Ollama/vLLM local), LangGraph/SDKs de agentes e **MCP (*Model Context Protocol*)**.
- **Observabilidade:** OpenTelemetry, OpenObserve, Prometheus/Grafana.
- **Integração STI:** **LTI 1.3** (*Learning Tools Interoperability*), **xAPI** (*Experience API*) e Webhooks assíncronos.

---

## 5. Roteiro Sugerido de Implementação (PaaS + STI)

1. **Fase 1 — Núcleo PaaS:** subir Ingress (Caddy), Gateway (Kong), PostgreSQL e Orquestrador básico com deploy em containers isolados.
2. **Fase 2 — Camada de IA e Eventos:** adicionar Kafka/NATS, AI Gateway (FastAPI) e banco vetorial para RAG.
3. **Fase 3 — Observabilidade e Agente SRE:** instrumentar tudo com OpenTelemetry e conectar o agente de diagnóstico.
4. **Fase 4 — Integração STI:** habilitar o segmento `Sandbox & STI`, expor eventos de execução para o Modelo do Estudante e conectar o tutor socrático via AI Gateway.
