import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { getTermData } from '@/data/terms'

export default function TermModal({ term, onClose }) {
    const data = term ? getTermData(term) : null

    return (
        <AnimatePresence>
            {term && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0, y: 10 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.95, opacity: 0, y: 10 }}
                        transition={{ type: "spring", damping: 20, stiffness: 350 }}
                        className="bg-[#0e0e11] border border-white/10 p-8 rounded-[32px] max-w-lg w-full relative shadow-2xl overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Decorative glow */}
                        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-purple-500/10 blur-[100px] rounded-full pointer-events-none"></div>
                        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-500/10 blur-[100px] rounded-full pointer-events-none"></div>

                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full z-10"
                        >
                            <X size={20} />
                        </button>

                        <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">
                            {data.name}
                        </h2>
                        <div className="h-1 w-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-6"></div>

                        <div className="space-y-6 relative z-10">
                            <p className="text-lg text-gray-300 leading-relaxed font-light">{data.description}</p>

                            {data.example && (
                                <div className="bg-black/30 rounded-xl p-5 border border-white/5 shadow-inner">
                                    <div className="text-[10px] text-gray-500 mb-2 uppercase tracking-widest font-semibold">Example Usage</div>
                                    <div className="font-mono text-sm text-blue-200/90 whitespace-pre-wrap leading-relaxed">{data.example}</div>
                                </div>
                            )}
                        </div>

                        <div className="mt-8 pt-6 border-t border-white/5 text-center">
                            <p className="text-xs text-gray-500 uppercase tracking-widest">Tap outside to close</p>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
