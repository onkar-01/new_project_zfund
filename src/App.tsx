import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Search from './components/Search'
import RepoList from './components/RepoList'
import axios from 'axios'

function App() {
   const [repos, setRepos] = useState([]);

  const fetchData = async () => {
    try {
      const data = await axios
        .get(`https://api.github.com/users/onkar-01/repos`)
        .then((res: any) => {
          setRepos(res.data);
        });
    } catch (error) {
      console.log(error);
    }
  };

  const searchData = (query: string) => {
      setRepos((prev) =>
        prev.filter((repo: any) =>
          repo.name.toLowerCase().includes(query.toLowerCase())
        )
      );
  };

 

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="App">
      <Search searchData={searchData} />
      <RepoList repos={repos}/>
    </div>
  )
}

export default App
