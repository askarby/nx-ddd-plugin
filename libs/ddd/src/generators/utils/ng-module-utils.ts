import type { Tree } from '@nx/devkit';

type NgModuleProperty =
  | 'declarations'
  | 'imports'
  | 'providers'
  | 'exports'
  | 'bootstrap';

interface NgModuleUtils {
  insertNgModuleProperty(
    tree: Tree,
    modulePath: string,
    name: string,
    property: NgModuleProperty
  ): void;
  insertNgModuleImport(
    tree: Tree,
    modulePath: string,
    importName: string
  ): void;
}

/**
 * Nx >= 23 only exposes these helpers via `@nx/angular/internal`, while
 * Nx 21 only exposes them via a deep import that Nx 23+ blocks.
 */
function loadNgModuleUtils(): NgModuleUtils {
  try {
    return require('@nx/angular/internal');
  } catch {
    return require('@nx/angular/src/generators/utils');
  }
}

const ngModuleUtils = loadNgModuleUtils();

export const insertNgModuleProperty = ngModuleUtils.insertNgModuleProperty;
export const insertNgModuleImport = ngModuleUtils.insertNgModuleImport;
