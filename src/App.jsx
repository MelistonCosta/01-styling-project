import AuthInputs from './components/AuthInputs.jsx';
import Exercise1 from './components/Exercise1.jsx';
import Exercise2 from './components/Exercise2.jsx';
import Header from './components/Header.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <AuthInputs />
        <Exercise1 />
        <Exercise2 />
      </main>
    </>
  );
}
