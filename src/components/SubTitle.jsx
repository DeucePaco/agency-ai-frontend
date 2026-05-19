import React from 'react'

const SubTitle = ({subtitle, desc}) => {
  return (
    <div className='text-left'>
        <h3 className='text-lg font-semibold text-[#334155] mb-2'>
            {subtitle}
        </h3>
        <p className='text-base text-[#64748b] leading-relaxed'>
            {desc}
        </p>
    </div>
  )
}

export default SubTitle