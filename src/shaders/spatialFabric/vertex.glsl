#define MAX_SPHERES 8
#define uSegmentSize 0.039

uniform float uTime;
uniform vec3 uSpherePositions[MAX_SPHERES];
uniform vec2 uSphereProps[MAX_SPHERES];
uniform int uSphereCount;
uniform float uGravity;

varying vec3 vPosition, vNormal;
varying vec2 vUv;

float random2D(vec2 value) {
    return fract(sin(dot(value.xy, vec2(12.9898,78.233))) * 43758.5453123);
}


void main() {
    vUv = uv;
    vec3 pos = position;
    float offset = 0.0;

    for (int i = 0; i < MAX_SPHERES; i++) {
        if (i >= uSphereCount) break;
        float uRadius = uSphereProps[i].x;
        float uMass = uSphereProps[i].y;
        
        vec3 sPos = uSpherePositions[i].xyz;

        float delta = length(pos.xy - sPos.xy);
   
        float F = uGravity * uMass / (delta + 0.01);
        offset -= clamp(0.0, 10.0 * uGravity * uMass, F);
    }

    pos.z = offset;    

    vec4 modelPosition = modelMatrix * vec4(pos, 1.0);

    float glitchTime = uTime - modelPosition.y;
    float glitchStrength = sin(glitchTime) + sin(glitchTime * 3.45) + sin(glitchTime * 8.76);
    glitchStrength /= 3.0;
    glitchStrength = smoothstep(0.3, 1.0, glitchStrength);
    glitchStrength *= 0.25;
    modelPosition.x += (random2D(modelPosition.xz + uTime) - 0.5) * glitchStrength;
    modelPosition.z += (random2D(modelPosition.zx + uTime) - 0.5) * glitchStrength;

    vec4 modelNormal = modelMatrix * vec4(normal, 0.0);

    gl_Position = projectionMatrix * viewMatrix * modelPosition;

    vPosition = modelPosition.xyz;
    vNormal = modelNormal.xyz;
}
