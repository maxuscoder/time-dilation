uniform sampler2D dayMap;
uniform sampler2D nightMap;

varying vec2 vEarthUv;
varying vec3 vViewNormal;
varying vec3 vViewPosition;

void main() {
  vec3 normal = normalize(vViewNormal);
  vec3 viewDirection = normalize(-vViewPosition);
  DirectionalLight sun = directionalLights[0];
  float sunCosine = dot(normal, sun.direction);
  float daylight = max(sunCosine, 0.0);
  float twilight = smoothstep(-0.15, 0.14, sunCosine) * (1.0 - smoothstep(0.14, 0.46, sunCosine));

  vec3 surface = texture2D(dayMap, vEarthUv).rgb;
  vec3 fill = vec3(0.009, 0.013, 0.024);
  vec3 color = surface * (fill + sun.color * daylight + vec3(0.14, 0.077, 0.039) * twilight);

  // Favor the dark blue water in the color map for specular reflection.
  float ocean = smoothstep(0.008, 0.053, surface.b - surface.r) * (1.0 - smoothstep(0.06, 0.24, surface.r));
  vec3 reflection = reflect(-sun.direction, normal);
  float glint = pow(max(dot(reflection, viewDirection), 0.0), 26.0) * ocean * daylight;
  color += sun.color * glint * 0.18;

  float night = 1.0 - smoothstep(-0.19, 0.025, sunCosine);
  float lights = pow(smoothstep(0.055, 0.95, texture2D(nightMap, vEarthUv).r), 1.2);
  color += vec3(0.78, 0.39, 0.12) * lights * night;

  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}
