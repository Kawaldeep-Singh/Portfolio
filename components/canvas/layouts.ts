import { Color } from "three";

/**
 * Three arrangements of the same 576 blocks:
 *   city     24 x 24 street plan
 *   stack    6 layers of 12 x 8, one per skill category
 *   monogram 24 x 24 plaza with a raised "K"
 */
export const COUNT = 576;
export const LAYERS = 6;
const PER_LAYER = COUNT / LAYERS;

export interface Layout {
  /** x, base y, z */
  position: Float32Array;
  /** width, height, depth */
  size: Float32Array;
  color: Float32Array;
}

const WHITE = new Color("#FBFDFC");
const STREET = new Color("#D5DEDA");
const STONE = new Color("#BCCCC5");
const PINE = new Color("#0E5A48");
const LEAF = new Color("#3F8A70");
const GOLD = new Color("#F5B335");

/** Colours a stack layer takes on while it is the selected one. */
export const ACTIVE_BASE = PINE;
export const ACTIVE_RAISED = GOLD;

/** Deterministic 0..1 noise, so the model is identical on every visit. */
export function hash(n: number) {
  const s = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return s - Math.floor(s);
}

function empty(): Layout {
  return {
    position: new Float32Array(COUNT * 3),
    size: new Float32Array(COUNT * 3),
    color: new Float32Array(COUNT * 3),
  };
}

function put(l: Layout, i: number, p: number[], s: number[], c: Color) {
  l.position.set(p, i * 3);
  l.size.set(s, i * 3);
  c.toArray(l.color, i * 3);
}

export function cityLayout(): Layout {
  const l = empty();
  for (let i = 0; i < COUNT; i++) {
    const gx = i % 24;
    const gz = Math.floor(i / 24);
    const x = gx - 11.5;
    const z = gz - 11.5;
    const lot = Math.floor(gx / 6) + Math.floor(gz / 6) * 4;
    const street = gx % 6 === 5 || gz % 6 === 5;
    const park = lot === 4 || lot === 11 || lot === 14;
    const r = hash(i);

    if (street) {
      put(l, i, [x, 0, z], [1, 0.05, 1], STREET);
    } else if (park) {
      const tree = r > 0.35;
      put(l, i, [x, 0, z], tree ? [0.55, 0.45 + r * 0.8, 0.55] : [0.98, 0.1, 0.98], LEAF);
    } else {
      const core = Math.exp(-((x + 1) ** 2 + (z + 2) ** 2) / 26);
      const h = 0.5 + r * r * 2 + core * (1.2 + hash(i + 900) * 6.2);
      const w = 0.8 + hash(i + 300) * 0.16;
      const tint = hash(i + 600);
      put(l, i, [x, 0, z], [w, h, w], tint > 0.965 ? GOLD : tint > 0.88 ? PINE : WHITE);
    }
  }
  return l;
}

/** Relief drawn on each layer: page layout, services, tables, nodes, pipeline, toolbox. */
const RELIEF = [
  ["############", "............", "##.#########", "##.#########", "##..........", "##.###.###.#", "##.###.###.#", "............"],
  ["............", ".##..##..##.", ".##..##..##.", "............", "............", ".##..##..##.", ".##..##..##.", "............"],
  ["............", "###.###.###.", "............", "###.###.###.", "............", "###.###.###.", "............", "............"],
  ["...##.......", "..####......", "..####..##..", "........##..", ".##.........", ".##...####..", "......####..", "............"],
  ["............", "##..........", "#####.......", "....#.......", "....#####...", "........#...", "........####", "............"],
  ["#.#.#.#.#.#.", "............", ".#.#.#.#.#.#", "............", "#.#.#.#.#.#.", "............", ".#.#.#.#.#.#", "............"],
];

export const layerOf = (i: number) => Math.floor(i / PER_LAYER);
export const isRaised = (i: number) => {
  const n = i % PER_LAYER;
  return RELIEF[layerOf(i)][Math.floor(n / 12)][n % 12] === "#";
};

export function stackLayout(): Layout {
  const l = empty();
  for (let i = 0; i < COUNT; i++) {
    const n = i % PER_LAYER;
    const raised = isRaised(i);
    put(
      l,
      i,
      [(n % 12) - 5.5, (LAYERS - 1 - layerOf(i)) * 1.75, Math.floor(n / 12) - 3.5],
      [0.94, raised ? 0.55 : 0.22, 0.94],
      raised ? STONE : WHITE
    );
  }
  return l;
}

export function monogramLayout(): Layout {
  const l = empty();
  for (let i = 0; i < COUNT; i++) {
    const gx = i % 24;
    const gz = Math.floor(i / 24);
    const inRows = gz >= 3 && gz <= 20;
    const stem = gx >= 5 && gx <= 8;
    const reach = Math.abs(gz - 11.5);
    const arm = gx >= 9 && gx <= 18 && Math.abs(reach - (gx - 9.5)) <= 2.3;
    const letter = inRows && (stem || arm);
    put(
      l,
      i,
      [gx - 11.5, 0, gz - 11.5],
      [0.94, letter ? 2.1 + hash(i) * 0.5 : 0.18 + hash(i) * 0.14, 0.94],
      letter ? (hash(i + 50) > 0.9 ? PINE : GOLD) : WHITE
    );
  }
  return l;
}
