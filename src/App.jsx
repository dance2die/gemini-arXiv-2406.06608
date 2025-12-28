import { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls } from '@react-three/drei'
import WordCloud from './components/3d/WordCloud'
import TaxonomySection from './components/ui/TaxonomySection'
import AnalysisSection from './components/ui/AnalysisSection'
import TermModal from './components/ui/TermModal'

function App() {
  const [selectedTerm, setSelectedTerm] = useState(null)

  return (
    <>
      <TermModal term={selectedTerm} onClose={() => setSelectedTerm(null)} />

      <div className="w-full h-screen bg-black relative overflow-hidden flex flex-col items-center justify-center">
        {/* Spotlights */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="absolute top-0 left-0 w-full p-12 z-10 pointer-events-none text-center">
          <div className="inline-block px-3 py-1 mb-4 border border-white/10 rounded-full bg-white/5 backdrop-blur-md">
            <span className="text-xs font-mono text-purple-300 uppercase tracking-widest">arXiv:2406.06608</span>
          </div>
          <h1 className="text-7xl md:text-8xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/50 drop-shadow-sm">
            The Prompt Report
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mt-6 max-w-2xl mx-auto font-light leading-relaxed">
            A systematic survey of <span className="text-white font-medium">58 prompting techniques</span>.
            <br />
            Exploring the taxonomy of prompt engineering.
          </p>
        </div>

        <Canvas camera={{ position: [0, 0, 35], fov: 90 }}>
          <fog attach="fog" args={['#202025', 0, 80]} />
          <Suspense fallback={null}>
            <group rotation={[10, 10.5, 10]}>
              <WordCloud onWordClick={setSelectedTerm} />
            </group>
            <Environment preset="city" />
          </Suspense>
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
          <p className="text-gray-500 animate-pulse text-sm">Click any term to explore • Scroll for analysis</p>
        </div>
      </div>

      <div className="relative z-20 bg-black">
        <TaxonomySection />
        <AnalysisSection />

        <footer className="py-12 text-center border-t border-white/5 bg-black/40 backdrop-blur-md">
          <p className="text-gray-500 text-sm">
            Designed with <span className="text-purple-400">♥</span> by AI Agent • Based on <a href="https://arxiv.org/abs/2406.06608" target="_blank" className="text-white hover:underline decoration-white/30 underline-offset-4">arXiv:2406.06608</a>
          </p>
        </footer>
      </div>
    </>
  )
}

export default App
