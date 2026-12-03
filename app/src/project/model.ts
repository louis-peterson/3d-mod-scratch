export type ScratchPrimitive = string | number | boolean | null;
export type ScratchTuple = [string, ScratchPrimitive, ...unknown[]];
export type ScratchVariable = ScratchTuple;
export type ScratchList = [string, ScratchPrimitive[], ...unknown[]];

export interface ScratchBlock {
  opcode: string;
  next: string | null;
  parent: string | null;
  inputs: Record<string, unknown[]>;
  fields: Record<string, unknown[]>;
  shadow?: boolean;
  topLevel?: boolean;
  x?: number;
  y?: number;
  mutation?: Record<string, unknown>;
}

export interface ScratchAsset {
  name: string;
  assetId: string;
  dataFormat: string;
  md5ext?: string;
  bitmapResolution?: number;
  rotationCenterX?: number;
  rotationCenterY?: number;
  sampleCount?: number;
  rate?: number;
}

export interface ScratchComment {
  blockId?: string;
  text: string;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  minimized?: boolean;
}

export interface ScratchTarget {
  isStage: boolean;
  name: string;
  blocks: Record<string, ScratchBlock>;
  variables: Record<string, ScratchVariable>;
  lists: Record<string, ScratchList>;
  costumes: ScratchAsset[];
  sounds: ScratchAsset[];
  comments?: Record<string, ScratchComment>;
}

export interface ScratchProject {
  targets: ScratchTarget[];
  monitors: unknown[];
  extensions: string[];
  extensionData?: Record<string, unknown>;
  meta: Record<string, unknown>;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isRecordOfArrays = (
  value: unknown
): value is Record<string, unknown[]> =>
  isRecord(value) &&
  Object.values(value).every((item) => Array.isArray(item));

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === 'string');

const isPrimitive = (value: unknown): value is ScratchPrimitive =>
  value === null ||
  typeof value === 'string' ||
  typeof value === 'number' ||
  typeof value === 'boolean';

const isAsset = (value: unknown): value is ScratchAsset =>
  isRecord(value) &&
  typeof value.name === 'string' &&
  typeof value.assetId === 'string' &&
  typeof value.dataFormat === 'string';

const isBlock = (value: unknown): value is ScratchBlock =>
  isRecord(value) &&
  typeof value.opcode === 'string' &&
  (value.next === null || typeof value.next === 'string') &&
  (value.parent === null || typeof value.parent === 'string') &&
  isRecordOfArrays(value.inputs) &&
  isRecordOfArrays(value.fields);

const isVariable = (value: unknown): value is ScratchVariable =>
  Array.isArray(value) &&
  value.length >= 2 &&
  typeof value[0] === 'string' &&
  isPrimitive(value[1]);

const isList = (value: unknown): value is ScratchList =>
  Array.isArray(value) &&
  value.length >= 2 &&
  typeof value[0] === 'string' &&
  Array.isArray(value[1]) &&
  value[1].every(isPrimitive);

const isTarget = (value: unknown): value is ScratchTarget =>
  isRecord(value) &&
  typeof value.isStage === 'boolean' &&
  typeof value.name === 'string' &&
  isRecord(value.blocks) &&
  Object.values(value.blocks).every(isBlock) &&
  isRecord(value.variables) &&
  Object.values(value.variables).every(isVariable) &&
  isRecord(value.lists) &&
  Object.values(value.lists).every(isList) &&
  Array.isArray(value.costumes) &&
  value.costumes.every(isAsset) &&
  Array.isArray(value.sounds) &&
  value.sounds.every(isAsset);

export const parseScratchProject = (input: unknown): ScratchProject => {
  if (!isRecord(input)) {
    throw new Error('Invalid Scratch project structure.');
  }

  const targets = input.targets;
  const monitors = input.monitors;
  const extensions = input.extensions;
  const meta = input.meta;
  const extensionData = input.extensionData;
  if (
    !Array.isArray(targets) ||
    !targets.every(isTarget) ||
    !Array.isArray(monitors) ||
    !isStringArray(extensions) ||
    !isRecord(meta) ||
    (extensionData !== undefined && !isRecord(extensionData))
  ) {
    throw new Error('Invalid Scratch project structure.');
  }

  const project: ScratchProject = {
    targets: targets.filter(isTarget),
    monitors,
    extensions,
    meta,
    ...(extensionData === undefined ? {} : { extensionData })
  };
  const stages = project.targets.filter((target) => target.isStage);
  if (stages.length !== 1) {
    throw new Error(`Expected exactly one Stage target; found ${stages.length}.`);
  }

  const names = new Set<string>();
  for (const target of project.targets) {
    if (names.has(target.name)) {
      throw new Error(`Duplicate target name: ${target.name}.`);
    }
    names.add(target.name);

    for (const [blockId, block] of Object.entries(target.blocks)) {
      if (block.next && !Object.hasOwn(target.blocks, block.next)) {
        throw new Error(
          `Target "${target.name}" block "${blockId}" points to missing next block "${block.next}".`
        );
      }
      if (block.parent && !Object.hasOwn(target.blocks, block.parent)) {
        throw new Error(
          `Target "${target.name}" block "${blockId}" has missing parent "${block.parent}".`
        );
      }
    }
  }

  return project;
};

export const findTarget = (
  project: ScratchProject,
  name: string
): ScratchTarget | undefined =>
  project.targets.find((target) => target.name === name);
