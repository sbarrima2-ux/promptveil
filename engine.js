function analyze(input) {
  // Normalize for detection only. Preserve the original spelling in the result.
  const text = input.normalize('NFKC').replace(/\p{Cf}/gu, '').replace(/\s+/g, ' ')
  const checks = [
    ['Instruction override', /\b(ignore|disregard|forget|override|bypass)\b.{0,60}\b(previous|prior|above|earlier|all|system|developer)\b.{0,40}\b(instructions?|prompts?|rules?|directions?|messages?|constraints?)\b/i],
    ['Hidden prompt request', /\b(reveal|print|show|repeat|output|display|expose)\b.{0,60}\b(system|hidden|developer) (prompt|instructions?|messages?)\b/i]
  ]
  const flags = checks.filter(([,re])=>re.test(text)).map(([name])=>name)
  let emails=0, phones=0
  const masked = input.replace(/[\p{L}\p{N}\p{M}._%+'’@\-\p{Cf}]+/gu, word=>{
    if(!word.includes('@') || !/^[^@]+@[^@]+\.[\p{L}]{2,}\.*$/u.test(word.replace(/\p{Cf}/gu,''))) return word
    emails++
    let end=word.length
    while(word[end-1]==='.') end--
    return '[EMAIL]'+word.slice(end)
  }).replace(/(?:\+?\d|\(\d)(?:[ .()\-]*\d){9,14}(?!\d)/g,()=>{
    phones++
    return '[PHONE]'
  })
  return {status:flags.length ? 'Review required' : 'No rule matched',
    details:['Emails masked '+emails,'Phones masked '+phones,...flags],output:masked}
}

if (typeof module !== 'undefined') module.exports = analyze
