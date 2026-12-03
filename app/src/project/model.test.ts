import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { findTarget, parseScratchProject } from './model';

describe('Scratch project model', () => {
  it('validates the extracted project and exposes its targets', () => {
    const rawProject: unknown = JSON.parse(
      readFileSync(
        new URL('../../../assets/project.json', import.meta.url),
        'utf8'
      )
    );
    const project = parseScratchProject(rawProject);

    expect(project.targets).toHaveLength(12);
    expect(findTarget(project, 'Paint')?.blocks).toHaveProperty('bA/');
    expect(findTarget(project, 'missing')).toBeUndefined();
  });

  it('rejects broken block links with target and block context', () => {
    const project = {
      targets: [
        {
          isStage: true,
          name: 'Stage',
          blocks: {
            block: {
              opcode: 'event_whenflagclicked',
              next: 'missing',
              parent: null,
              inputs: {},
              fields: {}
            }
          },
          variables: {},
          lists: {},
          costumes: [],
          sounds: []
        }
      ],
      monitors: [],
      extensions: [],
      meta: {}
    };

    expect(() => parseScratchProject(project)).toThrow(
      'Target "Stage" block "block" points to missing next block "missing".'
    );
  });
});
