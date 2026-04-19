varying vec2 vUv;

void main(){
    vec3 color = vec3(0.078, 0.465, 0.734);
    
    vec2 coord = vUv * 20.0;
    
    // расстояние до ближайшей линии (по X и Y)
    vec2 grid = abs(fract(coord - 0.5) - 0.5);
    
    // производные → дают экранную толщину
    vec2 d = fwidth(coord);
    
    // нормализация (ключевой момент)
    grid /= d;
    
    // толщина линии (в "пикселях")
    float thickness = 1.0;
    
    // линии
    float lineX = 1.0 - smoothstep(thickness, thickness + 1.0, grid.x);
    float lineY = 1.0 - smoothstep(thickness, thickness + 1.0, grid.y);
    
    float lines = max(lineX, lineY);
    
    gl_FragColor = vec4(color, lines);

//    vec3 color = vec3(0.055, 0.172, 0.41);
//    vec3 color = vec3(0.078, 0.465, 0.734);
//    
//    float linesX = step(0.9, mod(vUv.x * 20.0 + 0.5, 1.0));
//    float linesY = step(0.9, mod(vUv.y * 20.0 + 0.5, 1.0));
//
//    gl_FragColor = vec4(color, linesX+linesY);
}

