import React from 'react'

interface Props {
  number:    string
  text:      string
  className?: string
  onDark?:   boolean
}

const SectionLabel: React.FC<Props> = ({
  number, text, className = '', onDark = false,
}) => {
  const col = onDark ? 'text-[#929989]' : 'text-[#929989]'
  const bar = onDark ? 'bg-[#929989]/40' : 'bg-[#D7CFC2]'
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className={`font-mono text-[9px] tracking-[0.2em] uppercase ${col}`}>{number}</span>
      <div className={`h-px w-8 ${bar}`} />
      <span className={`font-mono text-[9px] tracking-[0.2em] uppercase ${col}`}>{text}</span>
    </div>
  )
}

export default SectionLabel
