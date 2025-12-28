import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import { TECHNIQUES } from '@/data/terms'

export default function TaxonomySection() {
    const [activeCategory, setActiveCategory] = useState(null)

    return (
        <section className="py-32 px-8 max-w-7xl mx-auto relative">
            {/* Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

            <h2 className="text-5xl font-bold mb-16 text-center bg-clip-text text-transparent bg-gradient-to-br from-white via-white to-gray-500">
                Taxonomy of Techniques
            </h2>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 relative z-10">
                {TECHNIQUES.map((cat, idx) => (
                    <div key={idx} className="group relative bg-[#0A0A0B] border border-white/5 rounded-3xl p-8 hover:border-white/10 transition-all duration-500 overflow-hidden">
                        {/* Hover Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <h3 className="text-xl font-medium mb-8 text-gray-200 flex items-center gap-3">
                            <span className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]"></span>
                            {cat.category}
                        </h3>
                        <div className="space-y-3 relative z-10">
                            {cat.items.map((item, i) => (
                                <TechniqueCard key={i} item={item} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

function TechniqueCard({ item }) {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div
            className="rounded-xl overflow-hidden cursor-pointer border border-transparent hover:border-white/10 hover:bg-white/5 transition-all duration-200"
            onClick={() => setIsOpen(!isOpen)}
        >
            <div className="p-3 px-4 flex justify-between items-center bg-white/[0.02]">
                <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">{item.name}</span>
                {isOpen ? <ChevronUp size={14} className="text-gray-500" /> : <ChevronDown size={14} className="text-gray-500" />}
            </div>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-4 pb-4 text-xs text-gray-400 bg-white/[0.02] border-t border-white/5"
                    >
                        <p className="mt-3 mb-2 leading-relaxed">{item.description}</p>
                        {item.example && (
                            <div className="bg-black/40 p-3 rounded-lg border border-white/5 font-mono text-[10px] text-green-400/90 shadow-inner">
                                {item.example}
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
