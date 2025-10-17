import './App.css';
import Jatekter from './components/Jatekter';
import {useState} from "react";

function App() {
  const [lista, setLista] = useState([" "," "," "," "," "," "," "," "," "]);
  
  const [kor, setKor] = useState(0);

  function katt(index) {
    console.log(index);

    const sl = [...lista];

    sl[index] = sl[index] === " " ? "yellow" : " ";

    if (index % 3 !== 0) {
      const bal = index - 1;
      sl[bal] = sl[bal] === " " ? "yellow" : " ";
    }

    if (index % 3 !== 2) {
      const jobb = index + 1;
      sl[jobb] = sl[jobb] === " " ? "yellow" : " ";
    }

    if (index >= 3) {
      const felso = index - 3;
      sl[felso] = sl[felso] === " " ? "yellow" : " ";
    }

    if (index <= 5) {
      const also = index + 3;
      sl[also] = sl[also] === " " ? "yellow" : " ";
    }

    setLista(sl);
    setKor(kor + 1);
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>Lights Out</h1>
      </header>
      <article>
        <Jatekter lista={lista} katt={katt} />
      </article>
      <footer>
        <p>A {kor}. körnél tartunk.</p>
      </footer>
    </div>
  );
}

export default App;