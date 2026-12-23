varying vec2 vEarthUv;
varying vec3 vViewNormal;
varying vec3 vViewPosition;

void main() {
  vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
  vEarthUv = uv;
  vViewNormal = normalMatrix * normal;
  vViewPosition = viewPosition.xyz;
  gl_Position = projectionMatrix * viewPosition;
}
