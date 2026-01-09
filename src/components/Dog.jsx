
import React, { useEffect, useRef } from 'react'
import * as THREE from "three"
import { useThree } from '@react-three/fiber'
import { useGLTF, useTexture, useAnimations } from '@react-three/drei'
import gsap from "gsap";
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Dog = () => {

    gsap.registerPlugin(useGSAP())
    gsap.registerPlugin(ScrollTrigger)

    const model = useGLTF("/models/dog.drc.glb")

    useThree(({ camera, scene, gl }) => {
        camera.position.z = 1.1;
        gl.toneMapping = THREE.ReinhardToneMapping
        gl.outputColorSpace = THREE.SRGBColorSpace
    })

    const { actions } = useAnimations(model.animations, model.scene)

    useEffect(() => {
        if (actions["Take 001"]) {
            actions["Take 001"].play()
        }
    }, [actions])

    const [
        mat2, mat8, mat9, mat10, mat12, mat13, mat19
    ] = (useTexture([
        "/matcap/mat-2.png",
        "/matcap/mat-8.png",
        "/matcap/mat-9.png",
        "/matcap/mat-10.png",
        "/matcap/mat-12.png",
        "/matcap/mat-13.png",
        "/matcap/mat-19.png",
    ])).map(texture => {
        texture.colorSpace = THREE.SRGBColorSpace
        return texture
    })

    const [normalMap] = (useTexture(["/dog_normals.jpg",]))
        .map(texture => {
            texture.flipY = false
            texture.colorSpace = THREE.SRGBColorSpace
            return texture
        })

    const [branchMap, branchNormalMap] = (useTexture(["/branches_diffuse.jpeg", "branches_normals.jpeg"]))
        .map(texture => {
            texture.colorSpace = THREE.SRGBColorSpace
            return texture
        })

    const material = useRef({
        uMatcap1: { value: mat19 },
        uMatcap2: { value: mat2 },
        uProgress: { value: 1.0 }
    })

    const dogMaterial = new THREE.MeshMatcapMaterial({
        normalMap: normalMap,
        matcap: mat2
    })

    const branchMaterial = new THREE.MeshMatcapMaterial({
        normalMap: branchNormalMap,
        map: branchMap
    })

    function onBeforeCompile(shader) {
        shader.uniforms.uMatcapTexture1 = material.current.uMatcap1
        shader.uniforms.uMatcapTexture2 = material.current.uMatcap2
        shader.uniforms.uProgress = material.current.uProgress

        shader.fragmentShader = shader.fragmentShader.replace(
            "void main() {",
            `
        uniform sampler2D uMatcapTexture1;
        uniform sampler2D uMatcapTexture2;
        uniform float uProgress;

        void main() {
        `
        )

        shader.fragmentShader = shader.fragmentShader.replace(
            "vec4 matcapColor = texture2D( matcap, uv );",
            `
          vec4 matcapColor1 = texture2D( uMatcapTexture1, uv );
          vec4 matcapColor2 = texture2D( uMatcapTexture2, uv );
          float transitionFactor  = 0.2;
          
          float progress = smoothstep(uProgress - transitionFactor,uProgress, (vViewPosition.x+vViewPosition.y)*0.5 + 0.5);

          vec4 matcapColor = mix(matcapColor2, matcapColor1, progress );
        `
        )
    }

    dogMaterial.onBeforeCompile = onBeforeCompile

    model.scene.traverse((child) => {
        if (child.name.includes("DOG")) {
            child.material = dogMaterial
        } else {
            child.material = branchMaterial
        }
    })

    const dogModel = useRef(model)


    useGSAP(() => {
        let mm = gsap.matchMedia();

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: "main",
                start: "top top",
                end: "bottom bottom",
                scrub: 2,
            }
        });

        // Responsive Animations
        mm.add({
            // Desktop 
            isDesktop: "(min-width: 800px)",
            // Mobile
            isMobile: "(max-width: 799px)",
        }, (context) => {
            let { isDesktop, isMobile } = context.conditions;

            // ANIMATION SEQUENCE

            // 1. HERO -> ABOUT
            // "shift the whole slightly left side" (Initial was 1.5)
            // "professional summary... z index greater" -> Bring Z forward to 0.5
            tl.to(dogModel.current.scene.position, {
                x: isDesktop ? 0.5 : 0,
                y: isDesktop ? -1.2 : -1.5,
                z: 0.3, // Brought forward
                duration: 1,
                ease: "power2.inOut"
            })
                .to(dogModel.current.scene.rotation, {
                    y: -Math.PI / 1.4,
                    duration: 1,
                    ease: "power2.inOut"
                }, "<")

                // 2. ABOUT -> EXPERIENCE
                // "shift the wolfs position a bit right wards" (Was -1.8) -> -1.2
                .to(dogModel.current.scene.position, {
                    x: isDesktop ? -0.6 : 0,
                    y: isDesktop ? -1.5 : -2.0,
                    z: -0.2,
                    duration: 2,
                    ease: "power2.inOut"
                })
                .to(dogModel.current.scene.rotation, {
                    y: Math.PI / 4,
                    x: 0,
                    duration: 2,
                    ease: "power2.inOut"
                }, "<")

                // 3. EXPERIENCE -> SKILLS
                // "increase its size by reducing its depth" (Bring Z forward)
                .to(dogModel.current.scene.position, {
                    x: isDesktop ? 0.8 : 0,
                    y: -1.4,
                    z: 0.8, // Closer/Larger/Reduced Depth (from negative to positive)
                    duration: 1.5,
                    ease: "power2.inOut"
                })
                .to(dogModel.current.scene.rotation, {
                    y: -Math.PI / 3,
                    x: 0,
                    z: Math.PI / 12,
                    duration: 1.5,
                    ease: "power2.inOut"
                }, "<")

                // 4. SKILLS -> PROJECTS
                // Transition state - Keeping similar depth context
                .to(dogModel.current.scene.position, {
                    x: isDesktop ? 1.05 : 0,
                    y: -1.4,
                    z: 0.5,
                    duration: 1.5,
                    ease: "power2.inOut"
                })
                .to(dogModel.current.scene.rotation, {
                    y: -Math.PI / 2.5,
                    z: 0,
                    duration: 1.5,
                    ease: "power2.inOut"
                }, "<")

                // 5. PROJECTS -> CONTACT
                // "increase the size of wolf again and make it go to left"
                .to(dogModel.current.scene.position, {
                    x: isDesktop ? -0.7 : 0, // Left
                    y: -1.4,
                    z: -0.4, // Very Large/Close
                    duration: 1.5,
                    ease: "power2.inOut"
                })
                .to(dogModel.current.scene.rotation, {
                    y: Math.PI / 1.1, // Face right
                    x: Math.PI / 6,
                    duration: 1.5,
                    ease: "power2.inOut"
                }, "<")

        }); // End matchMedia

    }, [])

    useEffect(() => {

        const handleHover = (projectType, matcap) => {
            const el = document.querySelector(`.title[data-project="${projectType}"]`);
            if (!el) return;

            el.addEventListener("mouseenter", () => {
                material.current.uMatcap1.value = matcap;

                gsap.to(material.current.uProgress, {
                    value: 0.0,
                    duration: 0.3,
                    onComplete: () => {
                        material.current.uMatcap2.value = material.current.uMatcap1.value;
                        material.current.uProgress.value = 1.0;
                    }
                });
            });
        };

        handleHover("go-for-gold", mat9);
        handleHover("dory", mat12);
        handleHover("portfolio", mat19);

        const titlesContainer = document.querySelector('.titles');
        if (titlesContainer) {
            titlesContainer.addEventListener("mouseleave", () => {
                material.current.uMatcap1.value = mat2;

                gsap.to(material.current.uProgress, {
                    value: 0.0,
                    duration: 0.3,
                    onComplete: () => {
                        material.current.uMatcap2.value = material.current.uMatcap1.value;
                        material.current.uProgress.value = 1.0;
                    }
                });
            });
        }

    }, [mat2, mat19, mat9, mat12])


    return (
        <>
            <primitive
                object={model.scene}
                position={[1.0, -1.5, 0]} // Initial: x=1.0 (Shifted slightly left from 1.5)
                rotation={[0, -Math.PI / 3, 0]}
                scale={2.2}
            />
            <directionalLight position={[0, 5, 5]} color={0xFFFFFF} intensity={10} />
            <ambientLight intensity={1} />
        </>
    )
}

export default Dog