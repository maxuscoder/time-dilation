uniform sampler2D cloudMap;

varying vec2 vEarthUv;
varying vec3 vViewNormal;
varying vec3 vViewPosition;

void main() {
  vec3 normal = normalize(vViewNormal);
  DirectionalLight sun = directionalLights[0];
  float sunCosine = dot(normal, sun.direction);
  float daylight = max(sunCosine, 0.0);
  float twilight = smoothstep(-0.13, 0.19, sunCosine) * (1.0 - smoothstep(0.19, 0.45, sunCosine));
  float coverage = smoothstep(0.08, 0.86, texture2D(cloudMap, vEarthUv).r);
  vec3 color = vec3(0.004, 0.007, 0.013)
    + sun.color * daylight * mix(0.48, 0.83, coverage)
    + vec3(0.13, 0.076, 0.051) * twilight;

  float facing = dot(normal, normalize(-vViewPosition));
  float edgeFade = smoothstep(0.0, 0.16, facing);
  gl_FragColor = vec4(color, coverage * edgeFade * 0.90);
  #include <colorspace_fragment>
}
