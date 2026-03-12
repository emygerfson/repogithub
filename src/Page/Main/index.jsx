import React, { useState, useCallback, useEffect } from 'react';
import { FaGithub, FaPlus, FaSpinner, FaTrash, FaBars } from 'react-icons/fa';
import { Conteiner, Form, Button, List, ButtonDelete } from './style.jsx';
import api from '../../services/api.js';
import { Link } from 'react-router-dom';

export default function Main() {
  const [newRepo, setNewRepo] = useState('');
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(false);

  // Carregar repositórios salvos
  useEffect(() => {
    const repoStorage = localStorage.getItem('repos');
    if (repoStorage) {
      setRepositories(JSON.parse(repoStorage));
    }
  }, []);

  // Salvar repositórios sempre que mudar
  useEffect(() => {
    if (repositories.length > 0) {
      localStorage.setItem('repos', JSON.stringify(repositories));
    }
  }, [repositories]);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();

      async function submit() {
        setLoading(true);
        setAlert(false);

        try {
          if (!newRepo.trim()) {
            throw new Error('Você não digitou um repositório válido');
          }

          const response = await api.get(`repos/${newRepo}`);

          const hasRepo = repositories.find(
            (repo) => repo.name === response.data.full_name
          );
          if (hasRepo) {
            throw new Error('Repositório já existente');
          }

          const data = {
            name: response.data.full_name,
            html_url: response.data.html_url,
          };

          setRepositories((prevRepos) => [...prevRepos, data]);
          setNewRepo('');
        } catch (err) {
          setAlert(true);
          console.error(err.message);
        } finally {
          setLoading(false);
        }
      }

      submit();
    },
    [newRepo, repositories]
  );

  function handleInputChange(e) {
    setNewRepo(e.target.value);
    setAlert(false);
  }

  const handleDelete = useCallback(
    (repo) => {
      const filteredRepos = repositories.filter((r) => r.name !== repo);
      setRepositories(filteredRepos);
    },
    [repositories]
  );

  return (
    <Conteiner>
      <h1>
        <FaGithub size={25} />
        Meus Repositórios
      </h1>

      <Form onSubmit={handleSubmit} error={alert}>
        <input
          type="text"
          placeholder="Adicionar Repositório"
          value={newRepo}
          onChange={handleInputChange}
        />

        <Button loading={loading ? 1 : 0}>
          {loading ? <FaSpinner size={14} /> : <FaPlus size={14} />}
        </Button>
      </Form>

      <List>
        {repositories.map((repository) => (
          <li key={repository.name}>
            <span>
              <ButtonDelete onClick={() => handleDelete(repository.name)}>
                <FaTrash size={12} />
              </ButtonDelete>
            </span>
            <span>{repository.name}</span>
            <div>
              <Link to={`/repositorio/${encodeURIComponent(repository.name)}`}>
                <FaBars size={16} />
              </Link>
            </div>
          </li>
        ))}
      </List>
    </Conteiner>
  );
}

  
