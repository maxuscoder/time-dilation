uniform float atmosphereRadius;

varying vec3 vViewNormal;
varying vec3 vViewPosition;

void main() {
  vec3 normal = normalize(vViewNormal);
  float facing = max(dot(normal, normalize(-vViewPosition)), 0.0);
  float impact = atmosphereRadius * sqrt(max(1.0 - facing * facing, 0.0));

  // Light travels through more atmosphere along the limb than through the center.
  float rim = pow(smoothstep(0.62, 1.0, impact), 4.0);
  float falloff = 1.0 - smoothstep(1.0, atmosphereRadius, impact);
  float sunCosine = dot(normal, directionalLights[0].direction);
  float scattering = smoothstep(-0.22, 0.62, sunCosine);
  vec3 color = mix(vec3(0.031, 0.069, 0.23), vec3(0.085, 0.36, 0.81), scattering);

  gl_FragColor = vec4(color, rim * falloff * (0.014 + 0.49 * scattering));
  #include <colorspace_fragment>
}
