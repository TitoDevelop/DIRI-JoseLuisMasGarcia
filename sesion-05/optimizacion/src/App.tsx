import { memo, useState } from 'react';

function Resumen({ limite }: { limite: number }) {
  let primos = 0;
  for (let n = 2; n <= limite; n++) {
    let divisor = 2;
    while (divisor * divisor <= n && n % divisor !== 0) divisor++;
    if (divisor * divisor > n) primos++;
  }
  return <p>Hay <strong>{primos}</strong> números primos entre 1 y {limite}.</p>;
}

const ResumenMemo = memo(Resumen);

export default function App() {
  const [contador, setContador] = useState(0);
  const [limite, setLimite] = useState(100000);
  const [optimizar, setOptimizar] = useState(true);
  const Resultado = optimizar ? ResumenMemo : Resumen;

  return (
    <main>
      <header>DIRI · Actividad 5.3</header>
      <h1>Contador y números primos</h1>
      <section>
        <output aria-label="Contador">{contador}</output>
        <button onClick={() => setContador(c => c + 1)}>Incrementar</button>
      </section>
      <label>Límite del cálculo
        <select value={limite} onChange={e => setLimite(Number(e.target.value))}>
          <option value="100000">100 000</option>
          <option value="200000">200 000</option>
        </select>
      </label>
      <Resultado limite={limite} />
      <label>
        <input type="checkbox" checked={optimizar}
          onChange={e => setOptimizar(e.target.checked)} />
        Usar React.memo
      </label>
    </main>
  );
}