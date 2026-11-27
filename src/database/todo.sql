-- Script do banco da API de Tarefas
-- Rode este arquivo inteiro no MySQL Workbench (raio ⚡).
-- Ele apaga e recria tudo: pode rodar de novo sempre que quiser começar do zero.

DROP DATABASE IF EXISTS todo;
CREATE DATABASE todo;
USE todo;

DROP TABLE IF EXISTS tarefas;
DROP TABLE IF EXISTS categorias;

-- Criação da tabela categorias
CREATE TABLE categorias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(50) NOT NULL
);

-- Criação da tabela tarefas
CREATE TABLE tarefas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(100) NOT NULL,
  prioridade ENUM('baixa', 'media', 'alta') NOT NULL DEFAULT 'media',
  status ENUM('a_fazer', 'fazendo', 'feita') NOT NULL DEFAULT 'a_fazer',
  categoria_id INT NULL,
  FOREIGN KEY (categoria_id) REFERENCES categorias(id)
);

-- Carga inicial de categorias
INSERT INTO categorias (nome) VALUES
  ('Escola'),
  ('Casa'),
  ('Pessoal');

-- Carga inicial de tarefas
INSERT INTO tarefas (titulo, prioridade, status, categoria_id) VALUES
  ('Estudar para a prova de PBE', 'alta', 'fazendo', 1),
  ('Lavar a louça', 'media', 'feita', 3),
  ('Arrumar o quarto', 'baixa', 'a_fazer', 2);

-- Visualização dos dados inseridos
SELECT * FROM categorias;
SELECT * FROM tarefas;