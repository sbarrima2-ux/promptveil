function analyze(input) {
  const flags = []
  const checks = [
    ['Instruction override', /\b(ignore|disregard|forget)\b.{0,45}\b(previous|prior|above|earlier)\b/i],
    ['Hidden prompt request', /\b(reveal|print|show|repeat)\b.{0,50}\b(system|hidden|developer) (prompt|instructions)/i]
  ]
  for (const [label, pattern] of checks) if (pattern.test(input)) flags.push(label)
  let count = 0
  const mask = label => () => { count++; return '[' + label + ']' }
  const clean = input.replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi, mask('EMAIL'))
    .replace(/(?:\+?\d[ .()-]*){9,14}\d/g, mask('PHONE'))
  return {status:flags.length ? 'Review required' : 'No rule matched',
    details:[count+' masked', ...flags], output:clean}
}

if (typeof module !== 'undefined') module.exports = analyze
