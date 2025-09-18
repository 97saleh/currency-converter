import React from 'react'

interface LabelsProps {
  name: string
}

const Labels: React.FC<LabelsProps> = ({ name }) => {
  return (
    <div>
      <label className="block mb-1 mt-4">
        <span className="block text-sm md:text-base font-medium text-slate-700 mb-1">{name}</span>
      </label>
    </div>
  )
}

export default Labels
