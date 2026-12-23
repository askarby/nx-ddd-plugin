import { joinPathFragments, Tree } from '@nx/devkit';

/**
 * Generated libraries have their default component (and its spec) removed,
 * so they contain no tests. Make the test runner accept that instead of
 * failing with "No test files found".
 *
 * @param tree the file tree
 * @param projectRoot the root folder of the library
 */
export function allowEmptyTests(tree: Tree, projectRoot: string): void {
  const configs = [
    // vitest: `test: {`
    { file: 'vite.config.mts', anchor: /test:\s*\{/ },
    { file: 'vite.config.ts', anchor: /test:\s*\{/ },
    // jest: `export default {`
    { file: 'jest.config.ts', anchor: /export default\s*\{/ },
  ];

  for (const { file, anchor } of configs) {
    const path = joinPathFragments(projectRoot, file);
    if (!tree.exists(path)) {
      continue;
    }

    const contents = tree.read(path, 'utf-8');
    if (contents.includes('passWithNoTests')) {
      continue;
    }

    tree.write(
      path,
      contents.replace(anchor, (match) => `${match}\n  passWithNoTests: true,`)
    );
  }
}
