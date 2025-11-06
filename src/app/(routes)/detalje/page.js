/** ved at have detalje mappe i (routes) mappe er link/navigation kun nødvendigt via: /detalje -> dermed undgår man (routes) mappen og hjælper med struktur og overblik **/

import Link from "next/link";

const detalje = () => {
    return (
      <Link href="/">
        <h1>Detalje side</h1>
      </Link>
    );
}
 
export default detalje;