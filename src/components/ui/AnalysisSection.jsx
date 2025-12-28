import React from 'react'

export default function AnalysisSection() {
    return (
        <section className="py-32 px-8 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-900/20 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <h2 className="text-5xl font-bold mb-16 text-center bg-clip-text text-transparent bg-gradient-to-br from-white via-white to-gray-500">
                    Meta-Analysis Findings
                </h2>

                <div className="grid md:grid-cols-2 gap-8 items-stretch">
                    <div className="space-y-6">
                        <div className="bg-[#0A0A0B] p-8 rounded-3xl border border-white/5 hover:border-white/10 transition-colors shadow-2xl">
                            <h3 className="text-xl font-medium mb-6 text-gray-200">Performance Impact</h3>
                            <p className="text-gray-400 mb-8 text-sm leading-relaxed">
                                Techniques like <span className="text-blue-400">Chain-of-Thought (CoT)</span> systematically improve performance on reasoning tasks across model sizes.
                            </p>

                            {/* Chart */}
                            <div className="space-y-4">
                                <div className="flex justify-between text-xs text-gray-500 mb-1">
                                    <span>Standard Prompting</span>
                                    <span>Baseline</span>
                                </div>
                                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                    <div className="h-full bg-gray-600 w-[45%] rounded-full opacity-50"></div>
                                </div>

                                <div className="flex justify-between text-xs text-blue-300/80 mb-1 mt-4">
                                    <span>CoT Prompting</span>
                                    <span>+35% Improvement</span>
                                </div>
                                <div className="h-2 bg-white/5 rounded-full overflow-hidden relative">
                                    <div className="absolute inset-0 bg-blue-500/20 blur-sm"></div>
                                    <div className="h-full bg-blue-500 w-[85%] rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-[#0A0A0B] p-8 rounded-3xl border border-white/5 hover:border-white/10 transition-colors">
                            <h3 className="text-xl font-medium mb-4 text-green-400/90">Technique Adoption</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Zero-shot and Few-shot prompting remain the most widely researched and adopted baselines, appearing in <span className="text-white">over 80%</span> of use cases.
                            </p>
                        </div>
                    </div>

                    <div className="relative bg-[#0A0A0B] rounded-3xl border border-white/5 p-8 flex flex-col justify-center items-center text-center overflow-hidden group hover:border-white/10 transition-colors">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>

                        <div className="relative z-10">
                            <div className="text-9xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-800 tracking-tighter mb-4">
                                58
                            </div>
                            <p className="text-lg text-gray-400 font-light tracking-wide uppercase">Distinct Techniques Identified</p>

                            <div className="mt-12 grid grid-cols-2 gap-6 w-full max-w-sm mx-auto">
                                <div className="bg-white/5 p-4 rounded-xl border border-white/5 backdrop-blur-sm">
                                    <span className="block text-3xl font-bold text-gray-200 mb-1">33</span>
                                    <span className="text-[10px] text-gray-500 uppercase tracking-widest">Vocabulary Terms</span>
                                </div>
                                <div className="bg-white/5 p-4 rounded-xl border border-white/5 backdrop-blur-sm">
                                    <span className="block text-3xl font-bold text-gray-200 mb-1">40</span>
                                    <span className="text-[10px] text-gray-500 uppercase tracking-widest">Multimodal Techs</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
