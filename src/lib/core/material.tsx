import { createContext, type HTMLAttributes, useContext } from 'react';
import { Filters } from './Filters';

export type Material = 'marble' | 'oak';

const MaterialContext = createContext<Material>('marble');

/** The material pieces are cut from: wood splits along its grain, stone anywhere. */
export function useMaterial() {
  return useContext(MaterialContext);
}

export interface MateriaRootProps extends HTMLAttributes<HTMLDivElement> {
  /** Glacial Marble (light) or Ember Oak (dark). */
  material?: Material;
}

/**
 * Sets the material for everything inside and mounts the shared lighting filters once. Pieces
 * outside a root still render, but without bevels.
 */
export function MateriaRoot({ material = 'marble', className, children, ...props }: MateriaRootProps) {
  return (
    <MaterialContext value={material}>
      <div {...props} data-material={material} className={['ma-root', className].filter(Boolean).join(' ')}>
        <Filters />
        {children}
      </div>
    </MaterialContext>
  );
}
