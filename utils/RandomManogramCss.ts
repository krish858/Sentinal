const themes = [
    'bg-[#1B2B3E] text-[#8CBEFF]',
    'bg-[#2B2438] text-[#C0A8F5]',
    'bg-[#33281E] text-[#F0B27A]',
    'bg-[#16302C] text-[#4ED8C0]',
    'bg-[#2E1F26] text-[#F090AE]',
    'bg-[#1E2E22] text-[#8FD46A]',
    'bg-[#1B2E33] text-[#7FCDE0]',
]

export function RandomManogramCss(issuer:string){
    let x = [...issuer].reduce((total, character) => total + character.charCodeAt(0),0)
    return themes[x % themes.length]
}