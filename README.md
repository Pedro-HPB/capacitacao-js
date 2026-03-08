# Projeto Final — Painel de Monitoramento de Projetos em Tempo Real

## 1. Contexto

A diretoria da organização deseja criar um **painel de monitoramento de projetos** que permita acompanhar o progresso das iniciativas em andamento.

Esse painel deverá buscar informações de projetos a partir de uma **API externa**, armazenar os dados em estruturas de dados JavaScript e atualizar automaticamente o progresso dos projetos ao longo do tempo, simulando um ambiente dinâmico de gestão.

O objetivo deste projeto é aplicar os principais conceitos de **JavaScript moderno**, especialmente aqueles relacionados a:

- assincronismo
- manipulação de dados
- organização lógica de código
- atualização dinâmica da interface

---

# 2. Objetivo do Projeto

Desenvolver, utilizando **JavaScript**, um sistema que:

- Busque projetos a partir de uma **API**
- Armazene os projetos em estruturas de dados adequadas
- Atualize automaticamente o progresso dos projetos
- Identifique projetos concluídos ou em risco
- Exiba **notificações no painel de interface**
- Atualize os **cards de projetos dinamicamente**

A interface visual será fornecida previamente.
O foco principal da atividade será **a lógica implementada em JavaScript e sua integração com o HTML**.

---

# 3. API a ser utilizada

Os dados iniciais deverão ser obtidos da seguinte API pública:

```
https://69ac5d0a9ca639a5217ecd0b.mockapi.io/capacitacaojs/projetos
```

Os dados retornados deverão ser **objetos da classe Projeto** presente no projeto, sendo necessário ainda sua codificação.

Exemplo do objeto:

```
{
  id: number,
  nome: string,
  progresso: number,
  prazo: number
  dataInicio: String | Date
  dataTerminio: String | Date
}
```

Outras propriedades podem ser criadas conforme necessário.

---

# 4. Requisitos Funcionais

O sistema deverá implementar as seguintes funcionalidades.

---

## 4.1 Buscar projetos da API

Criar uma função responsável por:

- Buscar dados da API
- Tratar erros de requisição
- Converter os dados recebidos em objetos de projeto
- Armazenar os projetos em um vetor (array)

A função deve utilizar obrigatoriamente:

- `fetch`
- `async/await`
- `try/catch`

---

## 4.2 Estrutura de dados dos projetos

Cada projeto deverá ser representado por um **objeto JavaScript** contendo pelo menos:

- `id`
- `nome`
- `progresso`
- `prazo`

Exemplo:

```
{
  id: 1,
  nome: "Sistema de Estoque",
  progresso: 45,
  prazo: 10
  dataInicio: 01/02/2026
  dataTerminio: 15/03/2026
}
```

Opcionalmente podem ser utilizados:

- classes
- funções construtoras
- factory functions
- e outros métodos que achar necessário

---

## 4.3 Armazenamento dos projetos

Todos os projetos devem ser armazenados em um **vetor (array)**.

Exemplo:

```
let projetos = []
```

Operações esperadas com o vetor:

- percorrer projetos
- atualizar progresso
- filtrar projetos
- calcular métricas

---

## 4.4 Atualização automática de progresso

O sistema deverá simular o avanço dos projetos automaticamente.

Utilizar:

```
setInterval()
```

A cada intervalo de tempo o sistema deverá:

- escolher projetos
- aumentar o progresso
- atualizar o estado do sistema
- atualizar os dados exibidos na interface

---

## 4.5 Detecção de projetos concluídos

Quando um projeto atingir **100% de progresso**, o sistema deverá:

- reconhecer o estado de conclusão
- registrar o evento
- disparar uma **notificação para o usuário**

A notificação deve aparecer no **painel de notificações da interface**, podendo ser exibida como **card ou item de lista**.

Para simular atraso de processamento, utilizar:

```
setTimeout()
```

Opcionalmente pode-se utilizar:

```
alert()
```

apenas como **forma complementar de aviso**, caso desejado.

---

## 4.6 Identificação de projetos em risco

Um projeto deve ser considerado **em risco** quando:

- o prazo estiver próximo
- o progresso estiver abaixo do esperado

A regra de avaliação pode ser definida pelos desenvolvedores.

Quando um projeto entrar em risco, o sistema deve:

- registrar o evento
- exibir uma **notificação no painel**

---

## 4.7 Atualização da interface

O sistema deverá atualizar dinamicamente os elementos da página, como:

- **cards de projetos**
- **progresso exibido**
- **lista de notificações**

Isso pode ser feito utilizando:

- `document.querySelector`
- `innerHTML`
- `createElement`
- manipulação do DOM

---

# 5. Requisitos Técnicos Obrigatórios

O projeto deve obrigatoriamente utilizar os seguintes recursos da linguagem.

### Comunicação com API

- `fetch`

### Assincronismo

- `async/await`

### Estruturas de dados

- objetos
- arrays (vetores)

### Temporização

- `setInterval`
- `setTimeout`

### Métodos de arrays

O projeto deve utilizar **pelo menos um exemplo de cada**:

- `map`
- `filter`
- `reduce`

---

# 6. Estrutura Esperada do Código

A solução deve demonstrar:

- separação de responsabilidades
- funções reutilizáveis
- organização lógica do código
- clareza de nomes de variáveis e funções

Exemplo de possíveis funções:

```
buscarProjetos()
renderizarProjetos()
atualizarProgresso()
calcularProgressoMedio()
verificarProjetosEmRisco()
notificarConclusao()
adicionarNotificacao()
```

---

# 7. Tratamento de Erros

O sistema deve lidar corretamente com falhas, por exemplo:

- erro ao acessar a API
- dados inválidos
- falha de rede

Esses casos devem ser tratados utilizando:

```
try / catch
```

sem quebrar a execução do sistema.

---

# 8. Controle de Versão com Git

Cada aluno deverá desenvolver o projeto utilizando **Git para controle de versão**.

Para isso:

- Cada aluno terá **sua própria branch no repositório**
- O desenvolvimento do projeto deverá ocorrer **nessa branch**
- Os commits devem representar **etapas claras de evolução do projeto**

Boas práticas esperadas:

- Commits frequentes
- Mensagens de commit claras e descritivas
- Organização do histórico de desenvolvimento
- Evolução progressiva do código (evitar apenas um commit final)

Exemplo de boas mensagens de commit:

```
feat: adicionar função de busca de projetos
fix: corrigir cálculo de progresso médio
refactor: reorganizar funções de renderização
```

Utilize a seguinte documentação como exemplo para mensagens de commit: https://www.conventionalcommits.org/en/v1.0.0/

O **histórico de commits será analisado como parte da avaliação**.

---

# 9. Critérios de Avaliação

Os projetos serão avaliados com base em:

### Uso correto de JavaScript

- uso adequado de `async/await`
- uso correto de `fetch`
- manipulação de arrays (`map`, `filter`, `reduce`)

### Organização do código

- clareza do código
- separação de responsabilidades
- funções bem estruturadas

### Funcionamento do sistema

- atualização automática de progresso
- detecção de projetos concluídos
- identificação de projetos em risco
- sistema de notificações
- atualização da interface

### Uso de Git

- commits frequentes
- mensagens de commit claras
- evolução progressiva do código
- organização do histórico de desenvolvimento

### Qualidade geral da solução

- legibilidade
- estrutura
- consistência lógica

---

# 10. Execução do projeto

É necessário executar o projeto em algum servidor por causo do uso de módulos do JS.

Utilize a extensão _Live Server_.

![alt text](live_server.png)

---

# 11. Desafios Extras (Opcional)

Para alunos que desejarem aprofundar a solução:

- botão para atualizar dados da API
- simulação de falha de rede
- histórico de alterações de progresso
- cálculo de progresso médio de todos os projetos
- ranking de projetos mais avançados
- filtro de projetos concluídos ou em risco

Estes desafios extras deverão ser feitos em um **outra branch criada a partir da sua**, após a finalização do projeto.

Estes desafios extras **não serão avaliados**, logo faça após o final do projeto.

---

# 12. Entrega

A entrega deverá conter:

- código JavaScript do projeto
- commits realizados durante o desenvolvimento
- breve explicação da lógica utilizada

---

# 13. Objetivo Pedagógico

Este projeto tem como finalidade consolidar conhecimentos fundamentais de **JavaScript moderno**, incluindo:

- programação assíncrona
- manipulação de dados
- organização de código
- integração com interface HTML
- uso de controle de versão com Git
- simulação de sistemas dinâmicos

A implementação deve priorizar **clareza, lógica e boas práticas de desenvolvimento**.
