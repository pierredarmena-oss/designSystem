// Petits visuels utilisés dans les pages Foundations.
// Les pages elles-mêmes (*.mdx) sont générées par scripts/build-foundations.mjs
// à partir de tokens/tokens.json : ces blocs ne contiennent aucune valeur.
import type { CSSProperties } from 'react';
import '../tokens.css';
import './foundations.css';

/** Pastille de couleur (damier derrière pour voir la transparence). */
export function Color({ value }: { value: string }) {
  return (
    <span className="fd-chip fd-checker">
      <span style={{ background: value }} />
    </span>
  );
}

/** Barre de la largeur d'un espacement. */
export function Bar({ size }: { size: string }) {
  return <span className="fd-bar" style={{ width: size }} />;
}

/** Rectangle avec un rayon d'angle. */
export function Corner({ radius }: { radius: string }) {
  return <span className="fd-radius" style={{ borderRadius: radius }} />;
}

/** Carte avec une ombre. */
export function Shadow({ value }: { value: string }) {
  return <span className="fd-shadow" style={{ boxShadow: value }} />;
}

/** Texte d'exemple rendu dans un style typo. */
export function Sample({ family, weight, size, lineHeight, uppercase }: { family: string; weight: number; size: string; lineHeight: string; uppercase?: boolean }) {
  const style: CSSProperties = {
    fontFamily: `'${family}', sans-serif`,
    fontWeight: weight,
    fontSize: size,
    lineHeight,
    textTransform: uppercase ? 'uppercase' : undefined,
  };
  return <span style={style}>Pay, save and manage your accounts</span>;
}

/** Étiquette « proposition » sur les phrases d'usage pas encore validées. */
export function Proposal() {
  return <span className="fd-badge">Proposal, to be validated by Pierre</span>;
}
