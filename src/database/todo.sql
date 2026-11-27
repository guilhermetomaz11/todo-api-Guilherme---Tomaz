-- Script do banco da API de Tarefas
-- Rode este arquivo inteiro no MySQL Workbench (raio ⚡).
-- Ele apaga e recria tudo: pode rodar de novo sempre que quiser começar do zero.

DROP DATABASE IF EXISTS todo;
CREATE DATABASE todo;
USE todo;

-- Criação da tabela categorias
CREATE TABLE categorias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL
);

-- Criação da tabela tarefas
CREATE TABLE tarefas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(255) NOT NULL,
  prioridade ENUM('baixa', 'media', 'alta') NOT NULL DEFAULT 'media',
  status ENUM('a_fazer', 'fazendo', 'feita') NOT NULL DEFAULT 'a_fazer',
  categoria_id INT NULL,
  FOREIGN KEY (categoria_id) REFERENCES categorias(id)
);

-- Carga inicial de categorias
INSERT INTO categorias (nome) VALUES
  ('Trabalho'),
  ('Estudos'),
  ('Pessoal');

-- Carga inicial de tarefas
INSERT INTO tarefas (titulo, prioridade, status, categoria_id) VALUES
  ('Estudar Node.js e Express', 'alta', 'fazendo', 2),
  ('Fazer compras da semana', 'media', 'a_fazer', 3),
  ('Revisar pull requests', 'baixa', 'feita', 1);

-- Visualização dos dados inseridos
SELECT * FROM categorias;
SELECT * FROM tarefas;