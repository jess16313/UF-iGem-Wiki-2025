import { OrbitControls, Stats } from '@react-three/drei';
import { Canvas, useLoader } from '@react-three/fiber';
import {GLTFLoader} from "three/examples/jsm/loaders/GLTFLoader.js";

export default function BoneCanvas() {
    const gltf = useLoader(GLTFLoader, "/assets/newskeletonmodel.glb");
    return(
            <Canvas camera={{ position: [0, 1.2, 8], fov:55 }}
                    shadows
                    style={{ width: '100%', height: '100%'}}
                    gl={{ alpha:true}}>
                <directionalLight
                    position={[-1.3, 6.0, 4.4]}
                    intensity={Math.PI * 2}
                />
                <primitive
                    object={gltf.scene}
                    position={[0, 0, 0]}
                />
                <OrbitControls
                 enableZoom={false}
                 autoRotate={true}
                 autoRotateSpeed={1}
                />
                <Stats />
            </Canvas>
    )
}

