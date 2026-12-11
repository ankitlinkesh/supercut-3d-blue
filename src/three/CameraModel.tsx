import { forwardRef, useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

/**
 * "Movie camera" by Riad saidi (BlendKit, royalty free), 33 separate parts.
 * Exported from blender/movie-camera.blend. In model space the lens points along +X.
 */
export const MODEL_URL = "/models/movie-camera.glb";

export type CameraParts = {
  nodes: Record<string, THREE.Object3D>;
};

type Part = { obj: THREE.Object3D; base: THREE.Vector3; dir: THREE.Vector3; dist: number; depth: number; spin: THREE.Vector3 };

/** Parts that stay put while everything else flies off them. */
const ANCHOR = "main_body_mesh";

/** Deterministic 0..1 noise per part, so the exploded layout is the same every visit. */
const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return ((h >>> 0) % 1000) / 1000;
};

export const CameraModel = forwardRef<
  THREE.Group,
  {
    onParts?: (p: CameraParts) => void;
    envIntensity?: number;
    explode?: { current: number };
    /** Half the visible screen, in model units: how far parts travel to reach the edges. */
    spread?: { current: { x: number; y: number } };
  }
>(function CameraModel({ onParts, envIntensity = 1.6, explode, spread }, ref) {
  const { scene } = useGLTF(MODEL_URL);

  const { model, nodes, parts } = useMemo(() => {
    const model = scene.clone(true);
    const nodes: Record<string, THREE.Object3D> = {};

    // Finish: satin anodised black body, bright glass, matte rubber details.
    const body = new THREE.MeshStandardMaterial({ color: "#2b3554", metalness: 0.85, roughness: 0.28, envMapIntensity: envIntensity });
    const glass = new THREE.MeshPhysicalMaterial({
      color: "#1a1830", metalness: 0.2, roughness: 0.03, clearcoat: 1, clearcoatRoughness: 0.02,
      iridescence: 1, iridescenceIOR: 1.6, iridescenceThicknessRange: [200, 600], envMapIntensity: envIntensity * 1.6,
    });
    const rubber = new THREE.MeshStandardMaterial({ color: "#18181c", metalness: 0.2, roughness: 0.65, envMapIntensity: envIntensity * 0.6 });
    const accent = new THREE.MeshStandardMaterial({ color: "#1f4fff", metalness: 0.3, roughness: 0.35, envMapIntensity: envIntensity });

    model.traverse((o) => {
      nodes[o.name] = o;
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      const n = o.name.toLowerCase();
      mesh.material = n.includes("glass") ? glass : n.includes("strap") || n.includes("pad") || n.includes("handle_main") ? rubber : n.includes("switch_rod") ? accent : body;
    });

    // Centre the rig on its bounding box so it rotates around its middle.
    const box = new THREE.Box3().setFromObject(model);
    const centre = box.getCenter(new THREE.Vector3());
    model.position.sub(centre);
    model.updateMatrixWorld(true);

    // Each part flies out from the body along the line from the body's centre to its own centre.
    const anchor = nodes[ANCHOR];
    const anchorCentre = anchor ? new THREE.Box3().setFromObject(anchor).getCenter(new THREE.Vector3()) : new THREE.Vector3();
    const parts: Part[] = [];
    model.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh || o.name === ANCHOR) return;
      // Re-pivot each part on its own centre so it spins in place, not around the rig origin.
      // Geometry is cloned because both canvases share the cached GLTF.
      mesh.geometry = mesh.geometry.clone();
      mesh.geometry.computeBoundingBox();
      const local = mesh.geometry.boundingBox!.getCenter(new THREE.Vector3());
      mesh.geometry.translate(-local.x, -local.y, -local.z);
      mesh.position.add(local);
      mesh.updateMatrixWorld(true);
      const c = new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3());
      const away = c.sub(anchorCentre);
      const r = hash(o.name);
      // Direction in the screen-facing plane (model X = along the lens, Y = up), fanned out a
      // little per part so pieces spread around the frame instead of lining up on one axis.
      let angle = Math.atan2(away.y, away.x);
      if (away.lengthSq() < 1e-6) angle = r * Math.PI * 2;
      angle += (r - 0.5) * 0.9 + (away.y >= 0 ? 0.25 : -0.25);
      parts.push({
        obj: o,
        base: o.position.clone(),
        dir: new THREE.Vector3(Math.cos(angle), Math.sin(angle), 0),
        dist: 0.55 + r * 0.22,
        depth: (away.z >= 0 ? 1 : -1) * (0.05 + r * 0.12),
        spin: new THREE.Vector3((r - 0.5) * 2.2, (hash(o.name + "y") - 0.5) * 2.2, (hash(o.name + "z") - 0.5) * 1.6),
      });
    });
    return { model, nodes, parts };
  }, [scene, envIntensity]);

  useEffect(() => {
    onParts?.({ nodes });
  }, [nodes, onParts]);

  useFrame(() => {
    const t = explode?.current ?? 0;
    const e = t * t * (3 - 2 * t);
    const sx = spread?.current.x ?? 0.4;
    const sy = spread?.current.y ?? 0.3;
    for (const p of parts) {
      // travel out to the edge of the frame (an ellipse sized to the screen), with a little depth
      p.obj.position.set(
        p.base.x + p.dir.x * sx * p.dist * e,
        p.base.y + p.dir.y * sy * p.dist * e,
        p.base.z + p.depth * e,
      );
      p.obj.rotation.set(p.spin.x * e, p.spin.y * e, p.spin.z * e);
    }
  });

  return (
    <group ref={ref}>
      <primitive object={model} />
    </group>
  );
});

useGLTF.preload(MODEL_URL);
