import React, { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'
import { TERMS_LIST as TERMS } from '@/data/terms'

function Word({ children, onClick, position, ...props }) {
    const color = new THREE.Color()
    const ref = useRef()
    const [hovered, setHovered] = useState(false)

    // Random "drift" or initial rotation can be added here if desired, 
    // but keeping them facing camera is usually best for readability.

    const over = (e) => (e.stopPropagation(), setHovered(true), document.body.style.cursor = 'pointer')
    const out = () => (setHovered(false), document.body.style.cursor = 'auto')

    useFrame(({ camera }) => {
        ref.current.quaternion.copy(camera.quaternion)
        ref.current.material.color.lerp(color.set(hovered ? '#60a5fa' : '#e2e8f0'), 0.1)
    })

    // Vary font size slightly based on position or random
    const fontSize = useMemo(() => 1.5 + Math.random(), [])

    return (
        <Text
            ref={ref}
            onPointerOver={over}
            onPointerOut={out}
            onClick={(e) => { e.stopPropagation(); onClick(children) }}
            position={position}
            fontSize={fontSize}
            letterSpacing={-0.05}
            lineHeight={1}
            material-toneMapped={false}
            {...props}
        >
            {children}
        </Text>
    )
}

function Cloud({ radius = 20, onWordClick }) {
    const words = useMemo(() => {
        const temp = []
        const count = TERMS.length
        const spherical = new THREE.Spherical()
        const phiSpan = Math.PI * (3 - Math.sqrt(5)) // Golden Angle

        for (let i = 0; i < count; i++) {
            // Fibonacci Sphere Distribution
            const y = 1 - (i / (count - 1)) * 2 // y goes from 1 to -1
            const radiusAtY = Math.sqrt(1 - y * y) // radius at y

            const theta = phiSpan * i

            const x = Math.cos(theta) * radiusAtY
            const z = Math.sin(theta) * radiusAtY

            const vec = new THREE.Vector3(x * radius, y * radius, z * radius)
            temp.push([vec, TERMS[i]])
        }
        return temp
    }, [radius])

    return words.map(([pos, word], index) => (
        <Word key={index} position={pos} children={word} onClick={onWordClick} />
    ))
}

export default function WordCloud({ onWordClick }) {
    const ref = useRef()

    useFrame((state, delta) => {
        // Slower, smoother rotation (originally 0.05, 0.02)
        ref.current.rotation.y += delta * 0.02
        ref.current.rotation.x += delta * 0.005
    })

    return (
        <group ref={ref}>
            <Cloud radius={22} onWordClick={onWordClick} />
        </group>
    )
}
