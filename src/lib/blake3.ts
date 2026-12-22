/**
 * Pure TypeScript BLAKE3 cryptographic hash (32-byte / 64-hex output).
 * Conforms to the official BLAKE3 specification (single-chunk and multi-chunk inputs).
 */

const IV = new Uint32Array([
  0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
  0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
]);

const MSG_PERM = [2, 6, 3, 10, 7, 0, 4, 13, 1, 11, 12, 5, 9, 14, 15, 8];

const CHUNK_START = 1;
const CHUNK_END = 2;
const PARENT = 4;
const ROOT = 8;

const BLOCK_LEN = 64;
const CHUNK_LEN = 1024;

function rotr(x: number, n: number): number {
  return (x >>> n) | (x << (32 - n));
}

function g(state: Uint32Array, a: number, b: number, c: number, d: number, mx: number, my: number) {
  state[a] = (state[a] + state[b] + mx) >>> 0;
  state[d] = rotr(state[d] ^ state[a], 16);
  state[c] = (state[c] + state[d]) >>> 0;
  state[b] = rotr(state[b] ^ state[c], 12);
  state[a] = (state[a] + state[b] + my) >>> 0;
  state[d] = rotr(state[d] ^ state[a], 8);
  state[c] = (state[c] + state[d]) >>> 0;
  state[b] = rotr(state[b] ^ state[c], 7);
}

function round(state: Uint32Array, m: Uint32Array) {
  g(state, 0, 4, 8, 12, m[0], m[1]);
  g(state, 1, 5, 9, 13, m[2], m[3]);
  g(state, 2, 6, 10, 14, m[4], m[5]);
  g(state, 3, 7, 11, 15, m[6], m[7]);
  g(state, 0, 5, 10, 15, m[8], m[9]);
  g(state, 1, 6, 11, 12, m[10], m[11]);
  g(state, 2, 7, 8, 13, m[12], m[13]);
  g(state, 3, 4, 9, 14, m[14], m[15]);
}

function permute(m: Uint32Array): Uint32Array {
  const out = new Uint32Array(16);
  for (let i = 0; i < 16; i += 1) {
    out[i] = m[MSG_PERM[i]];
  }
  return out;
}

function compress(
  cv: Uint32Array,
  blockWords: Uint32Array,
  counter: number,
  blockLen: number,
  flags: number,
): Uint32Array {
  const state = new Uint32Array([
    cv[0], cv[1], cv[2], cv[3],
    cv[4], cv[5], cv[6], cv[7],
    IV[0], IV[1], IV[2], IV[3],
    counter >>> 0,
    Math.floor(counter / 0x100000000) >>> 0,
    blockLen >>> 0,
    flags >>> 0,
  ]);

  let m: Uint32Array = new Uint32Array(blockWords);
  round(state, m); m = permute(m);
  round(state, m); m = permute(m);
  round(state, m); m = permute(m);
  round(state, m); m = permute(m);
  round(state, m); m = permute(m);
  round(state, m); m = permute(m);
  round(state, m);

  for (let i = 0; i < 8; i += 1) {
    state[i] = (state[i] ^ state[i + 8]) >>> 0;
    state[i + 8] = (state[i + 8] ^ cv[i]) >>> 0;
  }
  return state;
}

function bytesToWords(bytes: Uint8Array): Uint32Array {
  const padded = new Uint8Array(BLOCK_LEN);
  padded.set(bytes);
  const view = new DataView(padded.buffer);
  const words = new Uint32Array(16);
  for (let i = 0; i < 16; i += 1) {
    words[i] = view.getUint32(i * 4, true);
  }
  return words;
}

function wordsToHex(words: Uint32Array, count = 8): string {
  let out = "";
  for (let i = 0; i < count; i += 1) {
    const w = words[i];
    out += (w & 0xff).toString(16).padStart(2, "0");
    out += ((w >>> 8) & 0xff).toString(16).padStart(2, "0");
    out += ((w >>> 16) & 0xff).toString(16).padStart(2, "0");
    out += ((w >>> 24) & 0xff).toString(16).padStart(2, "0");
  }
  return out;
}

interface Output {
  inputCv: Uint32Array;
  blockWords: Uint32Array;
  counter: number;
  blockLen: number;
  flags: number;
}

function chainingValue(o: Output): Uint32Array {
  return compress(o.inputCv, o.blockWords, o.counter, o.blockLen, o.flags).slice(0, 8);
}

function rootHex(o: Output): string {
  const words = compress(o.inputCv, o.blockWords, 0, o.blockLen, o.flags | ROOT);
  return wordsToHex(words, 8);
}

function parentOutput(leftCv: Uint32Array, rightCv: Uint32Array): Output {
  const blockWords = new Uint32Array(16);
  blockWords.set(leftCv, 0);
  blockWords.set(rightCv, 8);
  return {
    inputCv: IV,
    blockWords,
    counter: 0,
    blockLen: BLOCK_LEN,
    flags: PARENT,
  };
}

function chunkOutput(chunkBytes: Uint8Array, chunkCounter: number): Output {
  let cv = new Uint32Array(IV);
  const len = chunkBytes.length;
  let offset = 0;
  let blocksCompressed = 0;

  while (len - offset > BLOCK_LEN) {
    const block = chunkBytes.subarray(offset, offset + BLOCK_LEN);
    const flags = blocksCompressed === 0 ? CHUNK_START : 0;
    cv = compress(cv, bytesToWords(block), chunkCounter, BLOCK_LEN, flags).slice(0, 8);
    offset += BLOCK_LEN;
    blocksCompressed += 1;
  }

  const lastBlock = chunkBytes.subarray(offset);
  const flags = (blocksCompressed === 0 ? CHUNK_START : 0) | CHUNK_END;
  return {
    inputCv: cv,
    blockWords: bytesToWords(lastBlock),
    counter: chunkCounter,
    blockLen: lastBlock.length,
    flags,
  };
}

export function blake3Bytes(input: Uint8Array): string {
  if (input.length <= CHUNK_LEN) {
    return rootHex(chunkOutput(input, 0));
  }

  const cvStack: Uint32Array[] = [];
  let offset = 0;
  let chunkCounter = 0;

  while (input.length - offset > CHUNK_LEN) {
    const chunk = input.subarray(offset, offset + CHUNK_LEN);
    let newCv = chainingValue(chunkOutput(chunk, chunkCounter));
    chunkCounter += 1;
    let totalChunks = chunkCounter;
    while ((totalChunks & 1) === 0) {
      const left = cvStack.pop()!;
      newCv = chainingValue(parentOutput(left, newCv));
      totalChunks >>>= 1;
    }
    cvStack.push(newCv);
    offset += CHUNK_LEN;
  }

  let out = chunkOutput(input.subarray(offset), chunkCounter);
  while (cvStack.length > 0) {
    const left = cvStack.pop()!;
    out = parentOutput(left, chainingValue(out));
  }
  return rootHex(out);
}

const encoder = new TextEncoder();

export function blake3(input: string): string {
  return blake3Bytes(encoder.encode(input));
}
