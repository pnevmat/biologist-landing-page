import * as THREE from 'three';

const container = document.getElementById('earth-container');

if (container) {
  // 1. Получаем размеры контейнера из CSS
  const size = Math.min(container.clientWidth, container.clientHeight);
  const width = size;
  const height = size;

  // 2. Инициализация сцены
  const scene = new THREE.Scene();

  // 3. Освещение (чтобы планета была объемной, а не плоским кругом)
  const sunLight = new THREE.DirectionalLight(0xffffff, 2.3);
  sunLight.position.set(5, 3, 5); // Свет падает сбоку-спереди

  const ambientLight = new THREE.AmbientLight(0x333333); // Легкая подсветка теней

  scene.add(sunLight);
  scene.add(ambientLight);

  // 4. Загрузка текстуры Земли
  let earth: THREE.Mesh | null = null;
  // const textureLoader = new THREE.TextureLoader();
  const bitmapLoader = new THREE.ImageBitmapLoader();

  bitmapLoader.load(
    './images/2kEarthDaymap.jpg',
    imageBitmap => {
      const earthTexture = new THREE.CanvasTexture(imageBitmap);
      earthTexture.wrapS = THREE.RepeatWrapping;
      earthTexture.minFilter = THREE.LinearFilter;

      // 5. Создание 3D-Земли
      const geometry = new THREE.SphereGeometry(2.5, 64, 64);
      const material = new THREE.MeshPhongMaterial({
        map: earthTexture,
        shininess: 15,
        emissive: new THREE.Color(0xffffff), // Цвет самосвечения (белый)
        emissiveMap: earthTexture, // Карта, которая будет светиться (сама Земля)
        emissiveIntensity: 0.4,
      });

      earth = new THREE.Mesh(geometry, material);
      earth.rotation.z = Math.PI;

      scene.add(earth);

      // Запускаем цикл рендеринга только ПОСЛЕ того, как Земля создана
      animate();
    },
    undefined,
    err => console.log('Avif image load error: ', err),
  );

  // 6. Инициализация камеры
  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
  camera.position.z = 12; // Отодвигаем камеру, чтобы планета влезла в экран

  // 7. Инициализация рендерера
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); // alpha: true делает фон прозрачным
  renderer.setSize(width, height);
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.setPixelRatio(window.devicePixelRatio);

  renderer.domElement.style.position = 'absolute';
  renderer.domElement.style.top = '50%';
  renderer.domElement.style.left = '50%';
  renderer.domElement.style.transform = 'translate(-50%, -50%)';
  renderer.domElement.style.width = `${size}px`;
  renderer.domElement.style.height = `${size}px`;
  renderer.domElement.style.borderRadius = '50%';
  renderer.domElement.style.objectFit = 'contain';
  renderer.domElement.style.margin = '0';
  renderer.domElement.style.padding = '0';
  renderer.domElement.style.zIndex = '1';

  container.appendChild(renderer.domElement);

  // 8. Цикл бесконечной анимации вращения
  function animate() {
    requestAnimationFrame(animate);

    if (earth) earth.rotation.y += 0.0015; // Скорость вращения вокруг оси Y

    renderer.render(scene, camera);
  }

  window.addEventListener('resize', () => {
    const size = Math.min(container.clientWidth, container.clientHeight);
    const w = size;
    const h = size;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
}
