import React from 'react'

const TestComponent = () => {
  return (
    <div className="min-h-screen bg-blue-500 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-gray-800">Test Component</h1>
        <p className="text-gray-600 mt-2">If you can see this styled, Tailwind is working!</p>
      </div>
    </div>
  )
}

export default TestComponent