/* Albin's "notes as we go". One entry per topic; each item is a line of HTML (KaTeX: $...$ or $$...$$). */
window.MYNOTES = [
  {topic: '1.1 Domains', items: [
    'No division, no $\\ln$, no $\\sqrt{\\;}$ → the domain is all of $\\mathbb{R}^2$',
    'Rules: bottom of a fraction $\\neq 0$, inside $\\ln$ $> 0$, inside $\\sqrt{\\;}$ $\\geq 0$',
    'The sketch is often just a circle: $$4 - x^2 - y^2 > 0 \\;\\Rightarrow\\; x^2 + y^2 < 4$$ inside a circle of radius 2 (dashed edge for $<$, solid for $\\leq$)'
  ]},
  {topic: '1.2 Limits', items: [
    '<b>Show the limit does not exist:</b>',
    '1. Sub $y = 0$ into $f$, then let $x \\to 0$.',
    '2. Sub $y = x$ into $f$, then let $x \\to 0$.',
    '3. If you get two different numbers, write "the limit does not exist".'
  ]}
];
