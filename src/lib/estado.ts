/*
  estado.ts — ¿el proyecto está en curso? El estado se escribe a mano en cada
  idioma («En curso» / «Ongoing»), así que la comparación vive acá y no
  repetida en cada página.
*/
export function enCurso(estado: string): boolean {
  return /curso|ongoing|progress/i.test(estado);
}
