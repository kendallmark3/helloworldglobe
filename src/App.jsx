import Globe from './Globe.jsx';
import PrincipleSky from './PrincipleSky.jsx';

export default function App() {
  return (
    <main className="splash">
      <PrincipleSky>
        <Globe />
      </PrincipleSky>
      <h1 className="greeting">Hello, World</h1>
    </main>
  );
}
