// import '@/styles/globals.css' 

export const Paragraph= ({data})=>{
    return (
        <div className="paragraph">

            {data}

        </div>
    )
}

export function SectionTitle({children, divStyle="", subtitle=""}) {
  return (
    <div>
      <div className={`text-4xl md:text-5xl font-bold text-gray-900 leading-tight font-tetra ${subtitle ? "mb-1" : "mb-4"}`}>{children}</div>
      {subtitle && <p className="text-base text-gray-500 mb-4">{subtitle}</p>}
      <div className={`w-14 h-1 rounded-full mb-4 ${divStyle}`} style={{ backgroundColor: '#00A99D' }} />
    </div>
  )
}

export function SectionText({children}){
  return (
    <div className="text-lg text-gray-600 leading-relaxed">{children}</div>
  )
}