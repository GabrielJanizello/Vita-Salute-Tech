# Vita & Salute Tech

> Plataforma SaaS multi-tenant para gestão de profissionais da saúde, acompanhamento de clientes e gerenciamento de planos de treino, dietas e agendamentos.

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-orange)
![Java](https://img.shields.io/badge/Java-21-red)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.x-green)
![React](https://img.shields.io/badge/React-19-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-blue)

---

## 📖 Sobre o Projeto

O **Vita & Salute Tech** é uma plataforma desenvolvida para atender profissionais da área da saúde, como nutricionistas, personal trainers e demais especialistas que necessitam gerenciar clientes, acompanhar sua evolução e organizar rotinas de atendimento.

O sistema foi concebido utilizando uma arquitetura **multi-tenant**, permitindo que cada profissional ou empresa possua seu próprio ambiente isolado, garantindo organização, escalabilidade e segurança dos dados.

O projeto está sendo desenvolvido com foco em boas práticas de engenharia de software, arquitetura de aplicações SaaS e construção de soluções próximas de cenários reais de mercado.

---

## ⚠️ Status do Projeto

O projeto encontra-se em **desenvolvimento ativo**.

Novas funcionalidades, melhorias de arquitetura, otimizações de segurança e recursos voltados à experiência do usuário estão sendo implementados continuamente.

Algumas funcionalidades descritas neste README podem estar em fase de desenvolvimento ou evolução.

---

# 🚀 Principais Funcionalidades

## 🔐 Autenticação e Segurança

* Login via JWT
* Criptografia de senhas utilizando Spring Security
* Controle de acesso por usuário autenticado
* Isolamento de dados por tenant
* Gerenciamento seguro de usuários da plataforma

---

## 🏢 Multi-Tenancy

A plataforma foi projetada seguindo o conceito de SaaS Multi-Tenant.

Cada tenant possui:

* Usuários próprios
* Clientes próprios
* Treinos próprios
* Dietas próprias
* Agendamentos próprios
* Dados isolados dos demais tenants

Esse modelo permite que múltiplos profissionais utilizem a mesma aplicação sem compartilhamento indevido de informações.

---

## 👥 Gestão de Clientes

Cadastro e gerenciamento de clientes contendo:

* Dados pessoais
* Informações de contato
* Histórico de acompanhamento
* Relacionamento com profissionais responsáveis

---

## 💪 Gestão de Treinos

Funcionalidades para:

* Criação de planos de treino
* Organização de exercícios
* Acompanhamento de evolução
* Associação de treinos aos clientes

---

## 🥗 Gestão de Dietas

Recursos para:

* Cadastro de planos alimentares
* Organização de refeições
* Personalização por cliente
* Acompanhamento nutricional

---

## 📅 Agendamentos

Controle de atendimentos e compromissos:

* Registro de consultas
* Organização de horários
* Gerenciamento da agenda do profissional
* Controle de atendimentos futuros

---

## 👨‍💼 Gestão de Usuários

A plataforma suporta diferentes perfis de usuários:

* OWNER
* PROFESSIONAL
* CLIENT

Permitindo a evolução futura para regras mais avançadas de autorização e permissões.

---

# 🏗️ Arquitetura

O projeto segue uma arquitetura baseada em:

```text
Frontend (React)
        │
        ▼
Backend API (Spring Boot)
        │
        ▼
PostgreSQL
```

Principais conceitos utilizados:

* REST API
* JWT Authentication
* Multi-Tenancy
* JPA/Hibernate
* Arquitetura em Camadas
* DTOs
* Validações
* Boas práticas de desenvolvimento backend

---

# 🛠️ Tecnologias Utilizadas

## Backend

* Java 21
* Spring Boot
* Spring Security
* Spring Data JPA
* Hibernate
* PostgreSQL
* Maven

## Frontend

* React
* TypeScript
* Vite
* React Router

## Banco de Dados

* PostgreSQL

---

# 📂 Estrutura Geral

```text
vita-salute-tech
│
├── backend
│   ├── controllers
│   ├── services
│   ├── repositories
│   ├── entities
│   ├── security
│   └── config
│
├── frontend
│   ├── components
│   ├── pages
│   ├── services
│   ├── routes
│   └── hooks
│
└── database
```

---

# 🔒 Segurança

Algumas medidas já implementadas:

* Senhas criptografadas
* Autenticação JWT
* Isolamento de dados por tenant
* Validação de autenticação nas rotas protegidas

Melhorias futuras planejadas:

* Refresh Token
* Recuperação de senha
* Auditoria de ações
* Controle avançado de permissões
* Rate Limiting

---

# 🎯 Objetivos do Projeto

Além de atender uma necessidade real de gestão de profissionais da saúde, o projeto também possui objetivos técnicos:

* Aprimorar conhecimentos em arquitetura SaaS
* Aplicar conceitos de Multi-Tenancy
* Evoluir práticas de segurança em APIs
* Desenvolver soluções escaláveis
* Consolidar conhecimentos em Java e Spring Boot
* Aplicar integração entre backend e frontend modernos

---

# 🚧 Roadmap

## Em Desenvolvimento

* Melhorias na experiência do usuário
* Evolução dos fluxos de treino
* Evolução dos fluxos de dieta
* Melhorias de segurança
* Novas funcionalidades administrativas

## Planejado

* Recuperação de senha
* Sistema de notificações
* Dashboard analítico
* Histórico de evolução dos clientes
* Integrações externas
* Deploy em ambiente cloud

---

# 🤝 Contribuição

Este projeto está em constante evolução.

Sugestões, feedbacks e discussões sobre arquitetura, segurança e boas práticas são sempre bem-vindos.

---

# 👨‍💻 Autor

**Gabriel Pietracatelli Janizello**

Estudante de Engenharia de Software e desenvolvedor focado em aplicações Full Stack, arquitetura de software e construção de soluções escaláveis para problemas reais.

---

## ⭐ Considerações Finais

O Vita & Salute Tech representa muito mais do que um projeto de estudos. Ele é uma oportunidade de aplicar conceitos utilizados em produtos reais, explorando desafios relacionados à arquitetura, segurança, multi-tenancy, regras de negócio e evolução contínua de software.

O projeto continuará recebendo melhorias e novas funcionalidades ao longo de sua evolução.
