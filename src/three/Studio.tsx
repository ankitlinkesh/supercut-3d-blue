import { Environment, Lightformer } from "@react-three/drei";

/** Studio lighting rendered locally into the reflection map: no HDR download. */
export function StudioLights({ rim = "#1f4fff" }: { rim?: string }) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <spotLight position={[4, 6, 5]} angle={0.45} penumbra={1} intensity={90} distance={30} castShadow={false} color="#fff4e8" />
      <pointLight position={[-5, 1.5, -3]} intensity={30} color={rim} distance={14} />
      <pointLight position={[3, -1, 4]} intensity={8} color="#8cc4ff" distance={10} />
      <Environment resolution={256} frames={1}>
        <color attach="background" args={["#3a4560"]} />
        <Lightformer form="rect" intensity={4} position={[0, 5, 2]} scale={[10, 2, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={2.4} position={[-6, 1, 1]} scale={[2, 6, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={2.8} position={[6, 0.5, 2]} scale={[1, 7, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer form="rect" intensity={1.2} position={[0, -3, 5]} scale={[8, 1, 1]} color="#ffd9c2" />
        <Lightformer form="rect" intensity={1.4} position={[-3, 2.5, 6]} scale={[3, 0.4, 1]} color={rim} />
      </Environment>
    </>
  );
}
