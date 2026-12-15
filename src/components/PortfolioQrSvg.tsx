import React, { useMemo } from "react";

interface PortfolioQrSvgProps {
  value: string;
  size?: number;
  bgColor?: string;
  fgColor?: string;
  className?: string;
}

// ISO/IEC 18004 Byte-mode QR code generator (Versions 1-4, ECC Level M)
interface VersionSpec {
  version: number;
  size: number;
  totalDataCodewords: number;
  ecCodewordsPerBlock: number;
  alignPos: number[];
}

const VERSIONS_M: VersionSpec[] = [
  {
    version: 1,
    size: 21,
    totalDataCodewords: 16,
    ecCodewordsPerBlock: 10,
    alignPos: [],
  },
  {
    version: 2,
    size: 25,
    totalDataCodewords: 28,
    ecCodewordsPerBlock: 16,
    alignPos: [6, 18],
  },
  {
    version: 3,
    size: 29,
    totalDataCodewords: 44,
    ecCodewordsPerBlock: 26,
    alignPos: [6, 22],
  },
  {
    version: 4,
    size: 33,
    totalDataCodewords: 64,
    ecCodewordsPerBlock: 18,
    alignPos: [6, 26],
  }, // 2 blocks of 32 data + 18 EC
];

function gfMultiply(x: number, y: number): number {
  let z = 0;
  for (let i = 7; i >= 0; i--) {
    z = (z << 1) ^ ((z >>> 7) * 0x11d);
    z ^= ((y >>> i) & 1) * x;
  }
  return z;
}

function rsGeneratorPoly(degree: number): number[] {
  const result = new Array<number>(degree).fill(0);
  result[degree - 1] = 1;
  let root = 1;
  for (let i = 0; i < degree; i++) {
    for (let j = 0; j < degree; j++) {
      result[j] = gfMultiply(result[j], root);
      if (j + 1 < degree) {
        result[j] ^= result[j + 1];
      }
    }
    root = gfMultiply(root, 0x02);
  }
  return result;
}

function rsComputeRemainder(data: number[], divisor: number[]): number[] {
  const result = new Array<number>(divisor.length).fill(0);
  for (const b of data) {
    const factor = b ^ result.shift()!;
    result.push(0);
    divisor.forEach((coef, i) => {
      result[i] ^= gfMultiply(coef, factor);
    });
  }
  return result;
}

function appendBits(val: number, len: number, bb: number[]): void {
  for (let i = len - 1; i >= 0; i--) {
    bb.push((val >>> i) & 1);
  }
}

function encodeQrMatrix(text: string): boolean[][] {
  const bytes = Array.from(new TextEncoder().encode(text));
  // Select smallest Version 1..4 at ECC M that fits (4 + 8 + 8*len bits <= 8*totalDataCodewords)
  const requiredBits = 4 + 8 + bytes.length * 8;
  const spec =
    VERSIONS_M.find((v) => requiredBits <= v.totalDataCodewords * 8) ??
    VERSIONS_M[3];

  const bb: number[] = [];
  appendBits(0b0100, 4, bb); // Byte mode
  appendBits(Math.min(bytes.length, spec.totalDataCodewords - 2), 8, bb);
  for (
    let i = 0;
    i < bytes.length && bb.length + 8 <= spec.totalDataCodewords * 8;
    i++
  ) {
    appendBits(bytes[i], 8, bb);
  }

  const capacityBits = spec.totalDataCodewords * 8;
  appendBits(0, Math.min(4, capacityBits - bb.length), bb);
  while (bb.length % 8 !== 0) {
    bb.push(0);
  }
  for (let padByte = 0xec; bb.length < capacityBits; padByte ^= 0xec ^ 0x11) {
    appendBits(padByte, 8, bb);
  }

  const dataCodewords: number[] = [];
  for (let i = 0; i < bb.length; i += 8) {
    let val = 0;
    for (let b = 0; b < 8; b++) {
      val = (val << 1) | bb[i + b];
    }
    dataCodewords.push(val);
  }

  // Build blocks (V1-V3 have 1 block; V4-M has 2 blocks)
  const numBlocks = spec.version === 4 ? 2 : 1;
  const blockDataLen = Math.floor(spec.totalDataCodewords / numBlocks);
  const divisor = rsGeneratorPoly(spec.ecCodewordsPerBlock);

  const dataBlocks: number[][] = [];
  const eccBlocks: number[][] = [];
  for (let b = 0; b < numBlocks; b++) {
    const slice = dataCodewords.slice(b * blockDataLen, (b + 1) * blockDataLen);
    dataBlocks.push(slice);
    eccBlocks.push(rsComputeRemainder(slice, divisor));
  }

  const allCodewords: number[] = [];
  for (let i = 0; i < blockDataLen; i++) {
    for (let b = 0; b < numBlocks; b++) {
      allCodewords.push(dataBlocks[b][i]);
    }
  }
  for (let i = 0; i < spec.ecCodewordsPerBlock; i++) {
    for (let b = 0; b < numBlocks; b++) {
      allCodewords.push(eccBlocks[b][i]);
    }
  }

  const n = spec.size;
  const modules: boolean[][] = Array.from({ length: n }, () =>
    new Array<boolean>(n).fill(false),
  );
  const isFunction: boolean[][] = Array.from({ length: n }, () =>
    new Array<boolean>(n).fill(false),
  );

  const setFunctionModule = (x: number, y: number, isDark: boolean) => {
    if (x >= 0 && x < n && y >= 0 && y < n) {
      modules[y][x] = isDark;
      isFunction[y][x] = true;
    }
  };

  // Timing patterns
  for (let i = 0; i < n; i++) {
    setFunctionModule(6, i, i % 2 === 0);
    setFunctionModule(i, 6, i % 2 === 0);
  }

  // Finder patterns
  const drawFinder = (cx: number, cy: number) => {
    for (let dy = -4; dy <= 4; dy++) {
      for (let dx = -4; dx <= 4; dx++) {
        const dist = Math.max(Math.abs(dx), Math.abs(dy));
        const xx = cx + dx;
        const yy = cy + dy;
        if (xx >= 0 && xx < n && yy >= 0 && yy < n) {
          setFunctionModule(xx, yy, dist !== 2 && dist !== 4);
        }
      }
    }
  };
  drawFinder(3, 3);
  drawFinder(n - 4, 3);
  drawFinder(3, n - 4);

  // Alignment pattern (Versions 2-4 have only bottom-right non-overlapping pos)
  if (spec.alignPos.length === 2) {
    const center = spec.alignPos[1];
    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        setFunctionModule(
          center + dx,
          center + dy,
          Math.max(Math.abs(dx), Math.abs(dy)) !== 1,
        );
      }
    }
  }

  // Reserve format info strips (set dummy first so zig-zag skips them)
  const drawFormatBits = (mask: number) => {
    const data = (0 << 3) | mask; // ECC M format indicator = 00
    let rem = data;
    for (let i = 0; i < 10; i++) {
      rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    }
    const bits = ((data << 10) | rem) ^ 0x5412;

    for (let i = 0; i <= 5; i++)
      setFunctionModule(8, i, ((bits >>> i) & 1) !== 0);
    setFunctionModule(8, 7, ((bits >>> 6) & 1) !== 0);
    setFunctionModule(8, 8, ((bits >>> 7) & 1) !== 0);
    setFunctionModule(7, 8, ((bits >>> 8) & 1) !== 0);
    for (let i = 9; i < 15; i++)
      setFunctionModule(14 - i, 8, ((bits >>> i) & 1) !== 0);

    for (let i = 0; i < 8; i++)
      setFunctionModule(n - 1 - i, 8, ((bits >>> i) & 1) !== 0);
    for (let i = 8; i < 15; i++)
      setFunctionModule(8, n - 15 + i, ((bits >>> i) & 1) !== 0);
    setFunctionModule(8, n - 8, true); // Dark module
  };
  drawFormatBits(0);

  // Place data bits in zig-zag order
  let bitIdx = 0;
  for (let right = n - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < n; vert++) {
      for (let j = 0; j < 2; j++) {
        const x = right - j;
        const upward = ((right + 1) & 2) === 0;
        const y = upward ? n - 1 - vert : vert;
        if (!isFunction[y][x] && bitIdx < allCodewords.length * 8) {
          const byteVal = allCodewords[bitIdx >>> 3];
          modules[y][x] = ((byteVal >>> (7 - (bitIdx & 7))) & 1) !== 0;
          bitIdx++;
        }
      }
    }
  }

  const applyMask = (mask: number) => {
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        if (isFunction[y][x]) continue;
        let invert = false;
        switch (mask) {
          case 0:
            invert = (x + y) % 2 === 0;
            break;
          case 1:
            invert = y % 2 === 0;
            break;
          case 2:
            invert = x % 3 === 0;
            break;
          case 3:
            invert = (x + y) % 3 === 0;
            break;
          case 4:
            invert = (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0;
            break;
          case 5:
            invert = ((x * y) % 2) + ((x * y) % 3) === 0;
            break;
          case 6:
            invert = (((x * y) % 2) + ((x * y) % 3)) % 2 === 0;
            break;
          case 7:
            invert = (((x + y) % 2) + ((x * y) % 3)) % 2 === 0;
            break;
        }
        if (invert) modules[y][x] = !modules[y][x];
      }
    }
  };

  const getPenalty = (): number => {
    let penalty = 0;
    // N1: adjacent same color in row/col
    for (let y = 0; y < n; y++) {
      let runColor = false;
      let runLen = 0;
      for (let x = 0; x < n; x++) {
        if (modules[y][x] === runColor) {
          runLen++;
          if (runLen === 5) penalty += 3;
          else if (runLen > 5) penalty += 1;
        } else {
          runColor = modules[y][x];
          runLen = 1;
        }
      }
    }
    for (let x = 0; x < n; x++) {
      let runColor = false;
      let runLen = 0;
      for (let y = 0; y < n; y++) {
        if (modules[y][x] === runColor) {
          runLen++;
          if (runLen === 5) penalty += 3;
          else if (runLen > 5) penalty += 1;
        } else {
          runColor = modules[y][x];
          runLen = 1;
        }
      }
    }
    // N2: 2x2 blocks
    for (let y = 0; y < n - 1; y++) {
      for (let x = 0; x < n - 1; x++) {
        const c = modules[y][x];
        if (
          c === modules[y][x + 1] &&
          c === modules[y + 1][x] &&
          c === modules[y + 1][x + 1]
        ) {
          penalty += 3;
        }
      }
    }
    return penalty;
  };

  let bestMask = 0;
  let minPenalty = Number.POSITIVE_INFINITY;
  for (let mask = 0; mask < 8; mask++) {
    applyMask(mask);
    drawFormatBits(mask);
    const p = getPenalty();
    if (p < minPenalty) {
      minPenalty = p;
      bestMask = mask;
    }
    applyMask(mask);
  }

  applyMask(bestMask);
  drawFormatBits(bestMask);
  return modules;
}

export const PortfolioQrSvg: React.FC<PortfolioQrSvgProps> = ({
  value,
  size = 74,
  bgColor = "#ffffff",
  fgColor = "#03050a",
  className,
}) => {
  const { pathD, viewSize } = useMemo(() => {
    const matrix = encodeQrMatrix(value);
    const quiet = 1;
    const parts: string[] = [];
    for (let y = 0; y < matrix.length; y++) {
      for (let x = 0; x < matrix[y].length; x++) {
        if (matrix[y][x]) {
          parts.push(`M${x + quiet},${y + quiet}h1v1h-1z`);
        }
      }
    }
    return {
      pathD: parts.join(""),
      viewSize: matrix.length + quiet * 2,
    };
  }, [value]);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox={`0 0 ${viewSize} ${viewSize}`}
      shapeRendering="crispEdges"
      className={className}
      role="img"
      aria-label={`QR code linking to ${value}`}
    >
      <rect width={viewSize} height={viewSize} fill={bgColor} />
      <path d={pathD} fill={fgColor} />
    </svg>
  );
};
