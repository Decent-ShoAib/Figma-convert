import React from 'react';
import logo from "../assets/images/logo.png"
import jeans from "../assets/images/jeans.png"
import certifiedLogo from "../assets/images/certified goats.png"
import orignalLogo from "../assets/images/orignalLogo.png"
import flowerLogo from "../assets/images/flower logo.png"
import group899 from "../assets/images/Group 899.png"
const ProductDetail = () => {
    return (
        <div className="min-h-screen bg-white">
            <header className="sticky top-0 z-50 bg-white shadow-sm px-6 py-4 flex justify-between items-center">
                <div className="flex items-center space-x-3">
                    <img src={logo} alt="Artistic Milliners Logo" className="h-10" />

                </div>
                <div className="flex items-center space-x-1 text-gray-600">
                    English <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-4 py-6">
                <div className="grid lg:grid-cols-2 gap-12">
                    <div className="aspect-[4/3] bg-gray-50 rounded-2xl overflow-hidden">
                        <img
                            src={jeans}
                            alt="Dual Tone Cotton Jeans"
                            className="w-full h-full object-cover" />

                    </div>

                    <div className="space-y-8">
                        <div>
                            <h1 className="text-3xl font-semibold text-gray-800 mb-3">Dual Tone Cotton Jeans</h1>
                            <p className="text-gray-600">
                                A stylish two-tone hoodie made from soft, breathable fabric for all-day comfort.
                            </p>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex-1">
                                <button className="w-full py-2 px-4 bg-teal-500 text-white rounded-lg text-sm">
                                    PEF Score
                                </button>
                                <div className="mt-2 text-center">
                                    <div className="text-4xl font-bold text-teal-500">1998</div>
                                    <div className="text-sm text-gray-500">ppts</div>
                                </div>
                            </div>
                            <div className="flex-1">
                                <button className="w-full py-2 px-4 bg-teal-500 text-white rounded-lg text-sm">
                                    French Score
                                </button>
                                <div className="mt-2 text-center">
                                    <div className="text-4xl font-bold text-teal-500">100</div>
                                    <div className="text-sm text-gray-500">ppts</div>
                                </div>
                            </div>
                        </div>

                        <section className="space-y-6">
                            <h2 className="text-2xl font-semibold text-gray-800">Sustainability</h2>
                            <div className="w-full">

                                <div className="hidden md:grid md:grid-cols-3 gap-6 w-full">
                                    {[
                                        { name: '100% Organic Cotton', icon: flowerLogo },
                                        { name: 'Certified GOTS', icon: certifiedLogo },
                                        { name: '100% Original Material', icon: orignalLogo }
                                    ].map((item, index) => (
                                        <div key={index} className="flex flex-col items-center text-center">
                                            <div className="w-16 h-16 rounded-full border-2 border-teal-500 flex items-center justify-center mb-2">
                                                <img src={item.icon} alt={item.name} className="w-10 h-10 object-contain" />
                                            </div>
                                            <span className="text-sm text-gray-600">{item.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        <section className="space-y-6">
                            <div className="flex justify-between items-center">
                                <h2 className="text-2xl font-semibold text-gray-800">Certificates</h2>
                                <button className="text-teal-500 text-sm flex items-center">
                                    View All <span className="ml-1">›</span>
                                </button>
                            </div>
                            <div className="grid grid-cols-3 gap-8">
                                {[
                                    { name: 'GOTS Certificate', icon: '🏆' },
                                    { name: 'OKEO-TEX Certificate', icon: '✅' },
                                    { name: 'B-CORP Certificate', icon: '🌟' }
                                ].map((cert, index) => (
                                    <div key={index} className="flex flex-col items-center text-center">
                                        <div className="w-16 h-16 rounded-full border-2 border-teal-500 flex items-center justify-center mb-2">
                                            <span className="text-2xl">{cert.icon}</span>
                                        </div>
                                        <span className="text-sm text-gray-600">{cert.name}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-xl font-semibold">Manufacturing</h2>
                            <ul className="space-y-3 bg-white p-4 rounded-lg">
                                <li className="flex justify-between items-center">
                                    <div className="flex items-center">
                                        <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                                        Origin
                                    </div>
                                    <span className="text-gray-600">Pakistan</span>
                                </li>
                                <li className="flex justify-between items-center">
                                    <div className="flex items-center">
                                        <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                                        Factory
                                    </div>
                                    <span className="text-gray-600">Eco Trace</span>
                                </li>
                                <li className="flex justify-between items-center">
                                    <div className="flex items-center">
                                        <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                                        Productive Date
                                    </div>
                                    <span className="text-gray-600">March 2025</span>
                                </li>
                            </ul>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-xl font-semibold">Sustainability Impact</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {[
                                    { label: 'Carbon Footprint', value: '2.1 kg CO2', icon: 'carbon-footprint' },
                                    { label: 'Water Usage', value: '850 L', icon: 'water-usage' },
                                    { label: 'Energy Usage', value: '1150 Kilo Watts', icon: 'energy-usage' }
                                ].map((impact, index) => (
                                    <div key={index} className="bg-white p-4 rounded-lg shadow-sm">
                                        <div className="flex items-start space-x-3">
                                            <img src={`/path-to-${impact.icon}-icon.png`} alt={`${impact.label} Icon`} className="w-6 h-6" />
                                            <div>
                                                <div className="font-semibold">{impact.value}</div>
                                                <div className="text-sm text-gray-600">{impact.label}</div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="space-y-6">
                            <h2 className="text-2xl font-semibold text-gray-800">Care Instructions</h2>
                            <div className="grid grid-cols-4 gap-8">
                                {[
                                    { name: 'Do Not Bleach', icon: '🚫' },
                                    { name: 'Tumble Dry Low', icon: '🌀' },
                                    { name: 'Iron On Low Heat', icon: '🔥' },
                                    { name: '30°C max', icon: '🌡️' }
                                ].map((instruction, index) => (
                                    <div key={index} className="flex flex-col items-center text-center">
                                        <div className="w-16 h-16 rounded-full border-2 border-teal-500 flex items-center justify-center mb-2">
                                            <span className="text-2xl">{instruction.icon}</span>
                                        </div>
                                        <span className="text-sm text-gray-600">{instruction.name}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            </div>

            <nav className="fixed bottom-0 left-0 right-0 bg-teal-500 p-4">
                <div className="max-w-screen-xl mx-auto grid grid-cols-4 gap-4">
                    {[
                        { name: 'Home', icon: '🏠', active: true },
                        { name: 'Composition', icon: '📋' },
                        { name: 'Supply Chain', icon: '🔄' },
                        { name: 'Impact', icon: '📊' }
                    ].map((item, index) => (
                        <div
                            key={index}
                            className={`flex flex-col items-center cursor-pointer ${item.active ? 'text-white' : 'text-teal-100'
                                }`}
                        >
                            <span className="text-xl mb-1">{item.icon}</span>
                            <span className="text-xs">{item.name}</span>
                        </div>
                    ))}
                </div>
            </nav>
        </div>
    );
};

export default ProductDetail;