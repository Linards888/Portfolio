'use client';

/* eslint-disable @typescript-eslint/no-explicit-any */

import { useEffect, useRef, useState } from 'react';
import type * as THREETypes from 'three';
import { useLang } from '@/context/LanguageContext';
import styles from './ModelViewer.module.css';

const BG = 0x16191c;

/** Loads a .glb only once it scrolls near the viewport; models are meshopt-compressed. */
export default function ModelViewer({ file, label }: { file: string; label: string }) {
  const { t } = useLang();
  const mountRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); io.disconnect(); } },
      { rootMargin: '300px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const el = mountRef.current!;
    let animId = 0;
    let renderer: THREETypes.WebGLRenderer | null = null;
    let ro: ResizeObserver | null = null;
    let io: IntersectionObserver | null = null;
    let onVisibility: (() => void) | null = null;
    let cancelled = false;
    setStatus('loading');

    (async () => {
      try {
        const THREE = (await import('three')) as typeof THREETypes;
        const { GLTFLoader } = (await import('three/examples/jsm/loaders/GLTFLoader.js')) as any;
        const { OrbitControls } = (await import('three/examples/jsm/controls/OrbitControls.js')) as any;
        const { MeshoptDecoder } = (await import('three/examples/jsm/libs/meshopt_decoder.module.js')) as any;
        if (cancelled) return;

        const w = el.clientWidth;
        const h = el.clientHeight;
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(BG);

        const camera = new THREE.PerspectiveCamera(38, w / h, 0.01, 100);
        camera.position.set(1.6, 1.1, 2.6);

        renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        renderer.setSize(w, h);
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        // the light never moves relative to the model, so draw the shadow once
        renderer.shadowMap.autoUpdate = false;
        let shadowFrames = 0;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        el.appendChild(renderer.domElement);

        scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x2a2f35, 2.2));
        const key = new THREE.DirectionalLight(0xffffff, 1.8);
        key.position.set(4, 8, 5);
        key.castShadow = true;
        key.shadow.mapSize.set(1024, 1024);
        key.shadow.radius = 6;
        key.shadow.bias = -0.0005;
        key.shadow.normalBias = 0.02;
        scene.add(key);

        const floor = new THREE.Mesh(
          new THREE.PlaneGeometry(20, 20),
          new THREE.ShadowMaterial({ opacity: 0.45 }),
        );
        floor.rotation.x = -Math.PI / 2;
        floor.receiveShadow = true;
        scene.add(floor);

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.08;
        controls.autoRotate = !reduceMotion;
        controls.autoRotateSpeed = 0.6;
        controls.enablePan = false;
        controls.minDistance = 1.2;
        controls.maxDistance = 6;
        controls.maxPolarAngle = Math.PI * 0.49;
        // stop spinning for good once someone grabs it
        controls.addEventListener('start', () => { controls.autoRotate = false; });

        new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).load(
          file,
          (gltf: any) => {
            if (cancelled) return;
            const model = gltf.scene as THREETypes.Group;
            model.traverse((c) => {
              const m = c as THREETypes.Mesh;
              if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; }
            });
            const box = new THREE.Box3().setFromObject(model);
            const size = box.getSize(new THREE.Vector3());
            const scale = 1.8 / Math.max(size.x, size.y, size.z);
            model.scale.setScalar(scale);
            const box2 = new THREE.Box3().setFromObject(model);
            const c = box2.getCenter(new THREE.Vector3());
            model.position.set(-c.x, -box2.min.y, -c.z);
            controls.target.set(0, (box2.max.y - box2.min.y) * 0.4, 0);
            scene.add(model);
            shadowFrames = 3;
            setStatus('ready');
          },
          (e: ProgressEvent) => { if (e.total) setProgress(e.loaded / e.total); },
          () => setStatus('error'),
        );

        ro = new ResizeObserver(() => {
          const nw = el.clientWidth, nh = el.clientHeight;
          if (!nw || !nh || !renderer) return;
          camera.aspect = nw / nh;
          camera.updateProjectionMatrix();
          renderer.setSize(nw, nh);
        });
        ro.observe(el);

        // only render while the viewer is on screen
        let onScreen = true;
        io = new IntersectionObserver(([entry]) => {
          onScreen = entry.isIntersecting;
          if (onScreen && !animId) loop();
        });
        io.observe(el);

        const loop = () => {
          if (!onScreen || document.hidden) { animId = 0; return; }
          animId = requestAnimationFrame(loop);
          controls.update();
          if (shadowFrames > 0) { renderer!.shadowMap.needsUpdate = true; shadowFrames--; }
          renderer!.render(scene, camera);
        };
        onVisibility = () => { if (!document.hidden && onScreen && !animId) loop(); };
        document.addEventListener('visibilitychange', onVisibility);
        loop();
      } catch (err) {
        console.error(err);
        setStatus('error');
      }
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(animId);
      ro?.disconnect();
      io?.disconnect();
      if (onVisibility) document.removeEventListener('visibilitychange', onVisibility);
      if (renderer) {
        renderer.domElement.remove();
        renderer.dispose();
      }
    };
  }, [visible, file]);

  return (
    <figure className={styles.wrap}>
      <div className={styles.viewer}>
        <div ref={mountRef} className={styles.canvas} data-ready={status === 'ready'} />
        {status !== 'ready' && status !== 'error' && (
          <div className={styles.overlay}>
            {t('Ielādē 3D modeli', 'Loading 3D model')}
            {progress > 0 && ` ${Math.round(progress * 100)} %`}
          </div>
        )}
        {status === 'error' && (
          <div className={styles.overlay}>{t('Modeli neizdevās ielādēt.', 'The model could not be loaded.')}</div>
        )}
      </div>
      <figcaption className={styles.caption}>
        <span>{label}</span>
        <span className={styles.hint}>{t('Velc, lai grieztu. Ritini, lai tuvinātu.', 'Drag to rotate. Scroll to zoom.')}</span>
      </figcaption>
    </figure>
  );
}
