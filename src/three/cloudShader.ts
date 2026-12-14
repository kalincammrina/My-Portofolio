export const cloudVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uProgress;
  uniform float uSize;
  uniform vec2 uPointer;

  attribute vec3 aHelix;
  attribute vec3 aGrid;
  attribute vec3 aGalaxy;
  attribute float aRand;

  varying float vRand;
  varying float vDepth;

  mat2 rotate2d(float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return mat2(c, -s, s, c);
  }

  void main() {
    // each point joins the morph at a slightly different moment
    float p = clamp(uProgress + (aRand - 0.5) * 0.45, 0.0, 3.0);

    vec3 pos = position;
    pos = mix(pos, aHelix, smoothstep(0.0, 1.0, p));
    pos = mix(pos, aGrid, smoothstep(0.0, 1.0, p - 1.0));
    pos = mix(pos, aGalaxy, smoothstep(0.0, 1.0, p - 2.0));

    float breathe = sin(uTime * 0.9 + aRand * 14.0) * 0.055;
    pos += normalize(pos + 0.0001) * breathe;

    pos.xz *= rotate2d(uPointer.x * 0.3);
    pos.yz *= rotate2d(-uPointer.y * 0.22);

    vec4 viewPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = uSize * (1.0 / max(0.001, -viewPosition.z)) * (0.55 + aRand * 0.9);

    vRand = aRand;
    vDepth = -viewPosition.z;
  }
`;

export const cloudFragmentShader = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;

  varying float vRand;
  varying float vDepth;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float radius = length(uv);
    if (radius > 0.5) discard;

    float alpha = smoothstep(0.5, 0.05, radius) * uOpacity;
    alpha *= smoothstep(20.0, 9.0, vDepth);

    vec3 color = mix(uColorA, uColorB, smoothstep(0.05, 0.95, vRand));
    gl_FragColor = vec4(color, alpha);
  }
`;
