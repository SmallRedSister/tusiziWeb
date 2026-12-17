// 首页头部的 3D 隧道动画。沿用旧官网（hexo-theme-react 的 tunnel 皮肤）的效果：
// 一串彩色多边形圆环排成螺旋隧道，镜头一直往里飞；颜色来自每个面的朝向（法线材质）。
// 和旧版相比：只在头部可见、页面在前台时才动；手机上圆环少一些；系统开了“减少动态效果”时只画一帧。
import { Mesh, MeshNormalMaterial, PerspectiveCamera, Scene, TorusGeometry, WebGLRenderer } from 'three';

export function startTunnel(host: HTMLElement) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = window.matchMedia('(max-width: 640px)').matches;

  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ antialias: !small, alpha: false, powerPreference: 'low-power' });
  } catch {
    return; // 不支持 WebGL 时保留 CSS 渐变背景
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));
  renderer.domElement.setAttribute('aria-hidden', 'true');
  host.appendChild(renderer.domElement);

  const scene = new Scene();
  const camera = new PerspectiveCamera(80, 1, 0.1, 10000);
  scene.add(camera);

  // 旧版参数：120 个圆环，半径 160、管径 75、13 边，沿螺旋排开
  const count = small ? 80 : 120;
  const geometry = new TorusGeometry(160, 75, 2, 13);
  const material = new MeshNormalMaterial();
  const rings: Mesh[] = [];
  for (let i = 0; i < count; i++) {
    const f = -i * 13;
    const ring = new Mesh(geometry, material);
    ring.position.set(57 * Math.cos(f), 57 * Math.sin(f), f * 1.25);
    ring.rotation.z = f * 0.03;
    scene.add(ring);
    rings.push(ring);
  }

  const speed = 0.1; // 每帧（60fps）前进的距离，和旧版一致
  const spin = 1;

  function resize() {
    const w = host.clientWidth;
    const h = host.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }

  function step(frames: number) {
    for (let i = 0; i < count; i++) {
      const ring = rings[i];
      ring.position.z += speed * frames;
      ring.rotation.z += ((i * spin) / 10000) * frames;
      if (ring.position.z > 0) ring.position.z = -1000;
    }
  }

  resize();
  new ResizeObserver(resize).observe(host);

  if (reduced) {
    step(600);
    renderer.render(scene, camera);
    host.classList.add('is-ready');
    return;
  }

  let visible = true;
  let running = false;
  let last = 0;
  function frame(now: number) {
    if (!visible || document.hidden) {
      running = false;
      return;
    }
    const frames = last ? Math.min((now - last) / (1000 / 60), 4) : 1;
    last = now;
    step(frames);
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  function play() {
    if (running || !visible || document.hidden) return;
    running = true;
    last = 0;
    requestAnimationFrame(frame);
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    play();
  }).observe(host);
  document.addEventListener('visibilitychange', play);

  // 先往前跑一段，让第一帧就是完整的隧道
  step(120);
  renderer.render(scene, camera);
  host.classList.add('is-ready');
  play();
}
