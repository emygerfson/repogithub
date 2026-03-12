import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Owner, ButtonBack, IssueList, PageNext, FilterList } from './style';
import api from '../../services/api.js';
import { FaArrowLeft } from 'react-icons/fa';

export default function Repositorio() {
  const { repositorio } = useParams();
  const [repository, setRepository] = useState(null);
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [filterIndex, setFilterIndex] = useState(0);

  const filters = React.useMemo(() => [
  { state: 'all', label: 'Todos' },
  { state: 'open', label: 'Abertas' },
  { state: 'closed', label: 'Fechadas' },
], []);

''
  useEffect(() => {
    async function loadRepo() {
      try {
        const nomerepo = decodeURIComponent(repositorio);
        const repoData = await api.get(`repos/${nomerepo}`);
        setRepository(repoData.data);
      } catch (error) {
        console.error("Erro ao carregar repositório:", error);
      } finally {
        setLoading(false);
      }
    }
    loadRepo();
  }, [repositorio]);

  useEffect(() => {
    async function loadIssues() {
      try {
        const nomerepo = decodeURIComponent(repositorio);
        const response = await api.get(`repos/${nomerepo}/issues`, {
          params: {
            state: filters[filterIndex].state,
            per_page: 5,
            page,
          },
        });
        setIssues(response.data);
      } catch (error) {
        console.error("Erro ao carregar issues:", error);
      }
    }
    loadIssues();
  }, [repositorio, page, filterIndex,filters]); // removido filters das dependências

  if (loading) {
    return <Container><p>Carregando...</p></Container>;
  }

  function handlePage(action) {
    setPage(action === 'back' ? page - 1 : page + 1);
  }

  function handleFilter(index) {
    setFilterIndex(index);
    setPage(1); // resetar para página 1 ao trocar filtro
  }

  return (
    <Container>
      <ButtonBack to="/">
        <FaArrowLeft size={16} color="#000" />
      </ButtonBack>

      {repository && (
        <Owner>
          <img src={repository.owner.avatar_url} alt={repository.owner.login} />
          <h1>{repository.name}</h1>
          <p>{repository.description}</p>
        </Owner>
      )}

      <FilterList active={filterIndex}>
        {filters.map((item, i) => (
          <button
            type="button"
            key={item.label}
            onClick={() => handleFilter(i)}
          >
            {item.label}
          </button>
        ))}
      </FilterList>

      <IssueList>
        {issues.map(issue => (
          <li key={issue.id}>
            <img src={issue.user.avatar_url} alt={issue.user.login} />
            <div>
              <strong>
                <a href={issue.html_url}>{issue.title}</a>
                {issue.labels.map(label => (
                  <span key={label.id}>{label.name}</span>
                ))}
              </strong>
              <p>{issue.user.login}</p>
            </div>
          </li>
        ))}
      </IssueList>

      <PageNext>
        <div>
          <button type="button" onClick={() => handlePage('back')} disabled={page < 2}>
            Voltar
          </button>
        </div>
        <div>
          <button type="button" onClick={() => handlePage('next')}>
            Próxima
          </button>
        </div>
      </PageNext>
    </Container>
  );
}



