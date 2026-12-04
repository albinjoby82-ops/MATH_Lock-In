/* Albin's "notes as we go". One entry per topic; each item is a line of HTML (KaTeX: $...$ or $$...$$). */
window.MYNOTES = [
  {topic: '1.1 Domains', items: [
    'No division, no $\\ln$, no $\\sqrt{\\;}$ → the domain is all of $\\mathbb{R}^2$',
    'Rules: bottom of a fraction $\\neq 0$, inside $\\ln$ $> 0$, inside $\\sqrt{\\;}$ $\\geq 0$',
    'The sketch is often just a circle: $$4 - x^2 - y^2 > 0 \\;\\Rightarrow\\; x^2 + y^2 < 4$$ inside a circle of radius 2 (dashed edge for $<$, solid for $\\leq$)',
    '<b>Dashed line = exclude the edge</b> ($>$, $<$, $\\neq$). <b>Solid line = edge included</b> ($\\geq$, $\\leq$).',
    '<b>Sketch method:</b> draw each condition on its own, then shade only where <b>all</b> of them are true.',
    '$y = x$ is the straight line through the origin at $45^\\circ$. <b>$x \\neq y$ means remove that line</b> (draw it dashed).',
    'Don\'t mix it up: $y \\neq 0$ removes the <b>$x$-axis</b>, and $x \\neq 0$ removes the <b>$y$-axis</b>.',
    '!!<b>Which side to shade?</b> Test a point, e.g. $(1,1)$ in $x+y&gt;0$: $2&gt;0$ ✓, so shade the side $(1,1)$ is on.',
    '<b>The boundary types, drawn</b> (shaded = allowed):<div style="display:flex;flex-wrap:wrap;gap:10px 16px;margin-top:6px"><figure class="fig" style="margin:0"><svg viewBox="0 0 140 135" width="150"><line x1="10" y1="25" x2="120" y2="25" class="out"/><text x="10" y="45" class="lb b">dashed: &gt;  &lt;  ≠</text><text x="10" y="58" class="lb">edge NOT included</text><line x1="10" y1="90" x2="120" y2="90" class="edge"/><text x="10" y="110" class="lb b">solid: ≥  ≤</text><text x="10" y="123" class="lb">edge included</text></svg><figcaption>The two line types</figcaption></figure><figure class="fig" style="margin:0"><svg viewBox="0 0 165 160" width="150"><path d="M30,80 a50,50 0 1,0 100,0 a50,50 0 1,0 -100,0 Z" class="in"/><line x1="10" y1="80" x2="150" y2="80" class="ax"/><line x1="80" y1="150" x2="80" y2="10" class="ax"/><text x="152" y="84" class="lb">x</text><text x="76" y="8" class="lb">y</text><path d="M30,80 a50,50 0 1,0 100,0 a50,50 0 1,0 -100,0 Z" class="out"/><text x="132" y="94" class="lb">3</text></svg><figcaption>$x^2+y^2&lt;9$: inside, dashed</figcaption></figure><figure class="fig" style="margin:0"><svg viewBox="0 0 165 160" width="150"><path d="M35,80 a45,45 0 1,0 90,0 a45,45 0 1,0 -90,0 Z" class="in"/><line x1="10" y1="80" x2="150" y2="80" class="ax"/><line x1="80" y1="150" x2="80" y2="10" class="ax"/><text x="152" y="84" class="lb">x</text><text x="76" y="8" class="lb">y</text><path d="M35,80 a45,45 0 1,0 90,0 a45,45 0 1,0 -90,0 Z" class="edge"/><text x="127" y="94" class="lb">2</text></svg><figcaption>$x^2+y^2\\le4$: inside, solid</figcaption></figure><figure class="fig" style="margin:0"><svg viewBox="0 0 165 160" width="150"><path d="M10,10 H150 V150 H10 Z M40,80 a40,40 0 1,0 80,0 a40,40 0 1,0 -80,0 Z" class="in" fill-rule="evenodd"/><line x1="10" y1="80" x2="150" y2="80" class="ax"/><line x1="80" y1="150" x2="80" y2="10" class="ax"/><text x="152" y="84" class="lb">x</text><text x="76" y="8" class="lb">y</text><path d="M40,80 a40,40 0 1,0 80,0 a40,40 0 1,0 -80,0 Z" class="out"/><text x="122" y="94" class="lb">2</text></svg><figcaption>$x^2+y^2&gt;4$: outside, dashed</figcaption></figure><figure class="fig" style="margin:0"><svg viewBox="0 0 165 160" width="150"><polygon points="10,10 150,10 150,150" class="in"/><line x1="10" y1="80" x2="150" y2="80" class="ax"/><line x1="80" y1="150" x2="80" y2="10" class="ax"/><text x="152" y="84" class="lb">x</text><text x="76" y="8" class="lb">y</text><line x1="10" y1="10" x2="150" y2="150" class="out"/><text x="96" y="140" class="lb">y = −x</text></svg><figcaption>$x+y&gt;0$: above $y=-x$</figcaption></figure><figure class="fig" style="margin:0"><svg viewBox="0 0 165 160" width="150"><polygon points="10,150 10,10 150,10" class="in"/><line x1="10" y1="80" x2="150" y2="80" class="ax"/><line x1="80" y1="150" x2="80" y2="10" class="ax"/><text x="152" y="84" class="lb">x</text><text x="76" y="8" class="lb">y</text><line x1="10" y1="150" x2="150" y2="10" class="out"/><text x="112" y="58" class="lb">y = x</text></svg><figcaption>$y&gt;x$: above $y=x$</figcaption></figure><figure class="fig" style="margin:0"><svg viewBox="0 0 165 160" width="150"><rect x="80" y="10" width="70" height="140" class="in"/><line x1="10" y1="80" x2="150" y2="80" class="ax"/><text x="152" y="84" class="lb">x</text><line x1="80" y1="150" x2="80" y2="10" class="out"/><text x="76" y="8" class="lb">y</text></svg><figcaption>$x&gt;0$: right of the $y$-axis</figcaption></figure><figure class="fig" style="margin:0"><svg viewBox="0 0 165 160" width="150"><rect x="10" y="10" width="140" height="140" class="in"/><line x1="80" y1="150" x2="80" y2="10" class="ax"/><text x="76" y="8" class="lb">y</text><line x1="10" y1="80" x2="150" y2="80" class="out"/><text x="152" y="84" class="lb">x</text></svg><figcaption>$y\\neq0$: everything but the $x$-axis</figcaption></figure></div>'
  ]},
  {topic: '1.2 Limits', items: [
    '<b>Show the limit does not exist:</b>',
    '1. Sub $y = 0$ into $f$, then let $x \\to 0$.',
    '2. Sub $y = x$ into $f$, then let $x \\to 0$.',
    '3. If you get two different numbers, write "the limit does not exist".',
    '<b>Plug in gives $\\frac00$:</b> the goal is to <b>factorise the bottom out of the top</b>, cancel it, then plug in.',
    'Example: $\\displaystyle\\lim_{(x,y)\\to(1,1)}\\frac{xy-y-2x+2}{x-1}$. Plug in → $\\frac00$.',
    'Group the top in pairs so the bottom $(x-1)$ comes out: $$xy-y-2x+2=y(x-1)-2(x-1)$$$$=(x-1)(y-2)$$',
    'Cancel and plug in: $$\\frac{(x-1)(y-2)}{x-1}=y-2\\quad\\to\\quad 1-2=-1$$'
  ]},
  {topic: '1.3 Continuity', items: [
    '!!<b>"Where is $f$ continuous?" = "find the domain".</b> Same rules: bottom $\\neq 0$, inside $\\ln$ $> 0$, inside $\\sqrt{\\;}$ $\\geq 0$.',
    'Works because polynomials, fractions, roots, $\\ln$, $\\sin$, $\\cos$, $e^x$ are continuous everywhere they are defined.',
    'Example: $f = \\dfrac{1}{x-y}$ → continuous everywhere except the line $y = x$.',
    '!!<b>Square root: the edge works.</b> $\\sqrt{0} = 0$ is fine, so $\\geq 0$ (solid line). Only <b>negative</b> inside fails. Example: $\\sqrt{x^2+y^2-1}$ works on $x^2+y^2=1$ and outside it, fails inside.',
    '!!<b>$\\ln$: the edge fails.</b> $\\ln 0$ is undefined, so $> 0$ (dashed line).',
    '<b>Exception, one point:</b> if $f$ gives $\\frac00$ there (a hole), find the limit (factorise, cancel, plug in). Filling the hole with that number = the <b>continuous extension</b>.'
  ]},
  {topic: '2.1 Partial derivatives', items: [
    '!r<b>ln rule:</b> derivative of the inside on top, inside on the bottom. $$\\frac{d}{dx}\\ln(\\text{inside}) = \\frac{(\\text{inside})\'}{\\text{inside}}$$',
    '!rComes from $\\frac{d}{dx}\\ln x = \\frac1x$ plus the chain rule: $\\frac{1}{\\text{inside}} \\times (\\text{inside})\'$',
    '!r<b>Root rule:</b> derivative of the inside on top, $2\\sqrt{\\text{inside}}$ on the bottom. $$\\frac{d}{dx}\\sqrt{\\text{inside}} = \\frac{(\\text{inside})\'}{2\\sqrt{\\text{inside}}}$$',
    '!rComes from $\\sqrt u = u^{1/2}$ and the power rule: $\\tfrac12 u^{-1/2} = \\dfrac{1}{2\\sqrt u}$, then times $(\\text{inside})\'$ (chain rule).',
    'Example: $\\dfrac{d}{dx}\\sqrt{x^2+1} = \\dfrac{2x}{2\\sqrt{x^2+1}} = \\dfrac{x}{\\sqrt{x^2+1}}$',
    'Example: $\\dfrac{d}{dx}\\ln(x^2+1) = \\dfrac{2x}{x^2+1}$',
    'Partials: same inside, differentiate it with respect to the letter you\'re on. $$\\frac{\\partial}{\\partial x}\\ln(x^2+y^3) = \\frac{2x}{x^2+y^3},\\qquad \\frac{\\partial}{\\partial y}\\ln(x^2+y^3) = \\frac{3y^2}{x^2+y^3}$$'
  ]},
  {topic: '2.2 Chain rule', items: [
    '!!<b>Last step: sub the formulas back in.</b> After multiplying and adding the branches, the answer still has $x$, $y$, $z$ in it. Swap each one for its formula in $t$, so the final answer is <b>only in $t$</b>.',
    'Example: $w = x^2$, $x = 3t$. $$\\frac{dw}{dt} = 2x \\cdot 3 = 6x \\;\\to\\; 6(3t) = 18t$$',
    'Stopping at $6x$ is not finished ✗',
    '<b>Two variables underneath</b> ($x$ and $y$ both depend on $r$ and $s$). Always write these two lines first:',
    '!!$$w_r = w_x\\,x_r + w_y\\,y_r \\qquad\\qquad w_s = w_x\\,x_s + w_y\\,y_s$$',
    'Then find the 4 small partials $x_r$, $x_s$, $y_r$, $y_s$ and put them in. Leave $w_x$ and $w_y$ as letters.'
  ]},
  {topic: '2.3 Implicit differentiation', items: [
    'When $z$ isn\'t given as "$z = \\ldots$" but is mixed into one equation with $x$ and $y$. You never solve for $z$.',
    '1. Move everything to one side and call it $F$: $$F(x,y,z) = 0$$',
    '2. Find $F_x$, $F_y$, $F_z$ the usual way. Treat $x$, $y$, $z$ as normal, separate letters.',
    '!!3. Use the formula: $$z_x = -\\frac{F_x}{F_z} \\qquad\\qquad z_y = -\\frac{F_y}{F_z}$$',
    '!!<b>Don\'t forget the minus sign.</b> It\'s the most common mistake.',
    '4. Plug in the point, if the question gives one.',
    '!!<b>"Where is $z_x = z_y = 0$?" Set the tops to 0:</b> $F_x = 0$ and $F_y = 0$. (A fraction is 0 when its top is 0.)',
    'Solve those for what you can, then put them back into the <b>original equation</b> to find the last letter.',
    'Example (Sheet 2 Q8): tops $-y = 0$ and $-x + z + 3y^2 = 0$ give $y = 0$ and $x = z$. Back in: $$z^3 - 2 = 0 \\;\\Rightarrow\\; z = \\sqrt[3]{2}$$ Point: $(\\sqrt[3]{2},\\ 0,\\ \\sqrt[3]{2})$'
  ]},
  {topic: '2.4 Jacobian matrix', items: [
    '!!<b>2×2 determinant:</b> top-left × bottom-right, minus top-right × bottom-left. $$\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix} = ad - bc$$',
    'Example: $$\\begin{vmatrix}2&1\\\\3&4\\end{vmatrix} = 2\\cdot4 - 1\\cdot3 = 5$$',
    '<b>Jacobian:</b> each row is one function, each column is one variable. Fill it with the partial derivatives, then take the determinant.',
    'Example: $f_1 = x^2+y^2$, $f_2 = 2xy$. $$J = \\begin{pmatrix}2x&2y\\\\2y&2x\\end{pmatrix}$$$$\\det J = 2x\\cdot2x - 2y\\cdot2y = 4x^2 - 4y^2$$',
    'Same rule for the Hessian in the $D$ test: $$D = f_{xx}\\,f_{yy} - (f_{xy})^2$$'
  ]},
  {topic: '2.5 Linearization and % change', items: [
    '!r<b>Linearization</b> (also called the standard linear approximation): $$L(x,y) = f(a,b) + f_x(a,b)\\,(x-a) + f_y(a,b)\\,(y-b)$$',
    '$(a,b)$ = the easy point where you know everything. $(x,y)$ = the new point you want to estimate.',
    '1. Find $f(a,b)$. 2. Find $f_x$ and $f_y$, then plug in $(a,b)$. 3. Fill the formula. 4. Put the new point into $L$: $f(x,y) \\approx L(x,y)$.',
    '<b>Estimate an awkward number</b> (Sheet 2 Q11, Q12): swap the awkward numbers for $x$ and $y$ to get $f$, round to a nearby easy point where $f$ is a whole number, then use $L$.',
    '!r<b>% change shortcut</b>, for $Q = k\\,a^m b^n$: $$\\%\\,Q \\approx m\\,(\\%\\,a) + n\\,(\\%\\,b)$$'
  ]},
  {topic: '3.1 Directional derivative', items: [
    '1. Find $f_x$ and $f_y$, then plug in the point.',
    '2. Make the direction a <b>unit vector</b>: divide by its length. $$\\langle 3,4\\rangle \\to \\left\\langle \\tfrac35, \\tfrac45 \\right\\rangle$$',
    '!!3. <b>Multiply each one by its part of the direction, then add</b> (dot product): $$D_{\\mathbf u}f = f_x\\,u_1 + f_y\\,u_2$$',
    'Not just $f_x + f_y$: each one gets multiplied by its part of $\\mathbf u$ first.',
    'Example: $f_x = 10$, $f_y = -20$, $\\mathbf u = \\left\\langle \\tfrac45, \\tfrac35 \\right\\rangle$ $$10\\cdot\\tfrac45 + (-20)\\cdot\\tfrac35 = 8 - 12 = -4$$',
    'Just adding would give $10 - 20 = -10$ ✗'
  ]},
  {topic: '3.1 Fastest increase and decrease', items: [
    '!!1. Find the gradient.',
    '!!2. Find its length.',
    '!!3. Divide the gradient by its length. That\'s the <b>up</b> direction, and its rate is <b>+length</b>.',
    '!!4. Flip the signs. That\'s the <b>down</b> direction, and its rate is <b>−length</b>.',
    'Example: $f = x^2+xy+y^2$ at $(-1,1)$. $\\nabla f = \\langle -1, 1\\rangle$, length $\\sqrt2$. $$\\text{up: } \\left\\langle -\\tfrac{1}{\\sqrt2}, \\tfrac{1}{\\sqrt2}\\right\\rangle,\\ \\text{rate } \\sqrt2$$$$\\text{down: } \\left\\langle \\tfrac{1}{\\sqrt2}, -\\tfrac{1}{\\sqrt2}\\right\\rangle,\\ \\text{rate } -\\sqrt2$$'
  ]},
  {topic: '3.2 Direction problems', items: [
    '<b>Type 1: "In which directions is the rate zero?"</b>',
    '1. Find $\\nabla f$ at the point.',
    '!!2. Swap the numbers and change one sign: $$\\langle a,\\ b\\rangle \\;\\to\\; \\langle b,\\ -a\\rangle$$',
    '3. Divide by its length. Give <b>both</b> answers: $\\mathbf u$ and $-\\mathbf u$.',
    'Example (Sheet 3 Q4): $\\nabla f = \\langle 2, 7\\rangle \\to \\langle 7, -2\\rangle$, length $\\sqrt{53}$. $$\\pm\\left\\langle \\tfrac{7}{\\sqrt{53}},\\ -\\tfrac{2}{\\sqrt{53}}\\right\\rangle$$',
    '<b>Type 2: "Can the rate be $k$?"</b> Yes only if $-\\|\\nabla f\\| \\le k \\le \\|\\nabla f\\|$.',
    '<b>Type 3: "Find the direction where the rate is $k$"</b>',
    '1. Find $\\nabla f = \\langle p, q\\rangle$ at the point. Call the direction $\\mathbf u = \\langle a, b\\rangle$.',
    '!!2. Write two equations: $$pa + qb = k \\qquad\\qquad a^2 + b^2 = 1$$',
    '3. Get $a$ on its own from the first, put it into the second, solve for $b$, then find $a$. Usually 2 answers.',
    'Example: $\\nabla f = \\langle 3, 4\\rangle$, rate 3 gives $\\langle 1, 0\\rangle$ and $\\left\\langle -\\tfrac{7}{25},\\ \\tfrac{24}{25}\\right\\rangle$'
  ]},
  {topic: '3.3 Tangent lines and planes', items: [
    'Write it as $F(x,y,z) = $ constant.',
    '!!1. <b>Find the partial derivatives first:</b> $$\\nabla F = \\langle F_x,\\ F_y,\\ F_z \\rangle$$',
    '2. Plug in the point. The three numbers you get are $A$, $B$, $C$.',
    '!r3. Put them into the plane formula: $$A(x-a) + B(y-b) + C(z-c) = 0$$',
    '<b>$A, B, C$</b> (capitals) = the partials at the point. <b>$a, b, c$</b> (lowercase) = the point itself. $x, y, z$ stay as letters.',
    'Tangent <b>line</b> (2D curve): same steps, just drop the $z$ part. $$A(x-a) + B(y-b) = 0$$',
    'Example (Sheet 3 Q10c): at $(0,1,2)$ the partials give $A=2,\\ B=2,\\ C=1$. $$2(x-0) + 2(y-1) + 1(z-2) = 0 \;\\Rightarrow\; 2x + 2y + z = 4$$',
    '!!<b>Check:</b> put the point back into your answer. $0 + 2 + 2 = 4$ ✓'
  ]},
  {topic: '4.1 Critical points and the D test', items: [
    '!!<b>$f_{xy}$ = differentiate in $x$ first, then in $y$.</b> Take $f_x$ and differentiate it in $y$.',
    'Example (Sheet 4 Q1d): $f_x = \\dfrac{y}{y+2}$. $y$ is on the top and bottom, so use the quotient rule: $$f_{xy} = \\frac{(1)(y+2) - (y)(1)}{(y+2)^2} = \\frac{2}{(y+2)^2}$$',
    'Check: $f_{yx}$ (take $f_y$, differentiate in $x$) gives the same answer, because $f_{xy} = f_{yx}$.'
,
    '!!<b>Tricky critical points: mirror-image equations</b> (swap $x$ and $y$ in one and you get the other). Multiply the first by $x$, the second by $y$, then <b>subtract</b>. You get $y^2 = x^2$, so $y = x$ or $y = -x$.',
    'Example (Sheet 4 Q13): halve both. $$2y - x - xy^2 = 0 \\qquad 2x - y - x^2y = 0$$ $\\times x$ and $\\times y$: $$2xy - x^2 - x^2y^2 = 0 \\qquad 2xy - y^2 - x^2y^2 = 0$$ Subtract: $y^2 - x^2 = 0$.',
    'Put each case back in. Now it is one letter only. $y = x$: $\;-x^3 + x = 0 \\Rightarrow x = 0,\\ 1,\\ -1$. $\\quad y = -x$: $\;-x^3 - 3x = 0 \\Rightarrow x = 0$ only.',
    'Points: $(0,0),\\ (1,1),\\ (-1,-1)$',
    '!r<b>Calculator:</b> it can\'t solve two non-linear equations at once. Get it to one letter first, then <b>Equation → Polynomial → degree 3</b> (ignore complex answers). Check each point with <b>CALC</b>: both equations should give 0.'
  ]},
  {topic: '4.2 Critical points with 3 variables', items: [
    '<b>Step 4, read the signs:</b> work out $|H_1|$, $|H_2|$, $|H_3|$ at the point, then write <b>just their signs</b> in order.',
    '$$|H_1| = f_{xx} \\qquad |H_2| = f_{xx}f_{yy} - (f_{xy})^2 \\qquad |H_3| = \\det H$$',
    '!!<b>$+,\\ +,\\ +$</b> (all plus) → positive definite → <b>minimum</b>',
    '!!<b>$-,\\ +,\\ -$</b> (alternating, starts with minus) → negative definite → <b>maximum</b>',
    '!!<b>Anything else</b> (no zeros) → indefinite → <b>saddle</b>. A zero anywhere → the test can\'t decide.',
    'Same as the 2-variable $D$ test, one step longer: $+,+$ = min and $-,+$ = max.',
    'Example: $|H_1| = -2,\\ |H_2| = 6,\\ |H_3| = -24$ → $-,\\ +,\\ -$ → negative definite → maximum.',
    'Example: $|H_1| = 3,\\ |H_2| = -5,\\ |H_3| = 12$ → $+,\\ -,\\ +$ → indefinite → saddle.',
    '!r<b>In the exam write the middle word</b> ("$H$ is negative definite"), then max / min / saddle.'
  ]},
  {topic: '4.3 Lagrange multipliers', items: [
    '<b>"subject to" splits the question:</b> before it is $f$, after it is the constraint $g = c$.',
    '!!<b>The one equation:</b> $$\\nabla f = \\lambda\\,\\nabla g$$ one line per variable: $f_x = \\lambda g_x,\\ f_y = \\lambda g_y$ (plus $f_z = \\lambda g_z$ in 3D).',
    '<b>Method:</b> find the gradients → write the Lagrange equations → get $\\lambda$ on its own from one, put it into the other → use the constraint.',
    '!!<b>Dividing = case split, every time.</b> Case A: the thing you divide by is $0$. Case B: it isn\'t, so divide.',
    '!!<b>Each case gives a candidate.</b> Plug it into $f$ and write it down, e.g. Q16: $y = 0$ → $f = x \\cdot 0^6 = 0$ → candidate $0$.',
    '<b>At the end:</b> compare every candidate. Biggest = max, smallest = min.'
  ]},
  {topic: '5.1 Second order: right side = 0', items: [
    '<b>Swap to get the auxiliary equation:</b> number of dashes = power of $r$. $$y\'\' \\to r^2 \\qquad y\' \\to r \\qquad y \\to 1$$',
    'Example: $y\'\' - 4y\' + 3y = 0$ → $r^2 - 4r + 3 = 0$ → $r = 1,\\ 3$',
    '!!<b>Two different roots</b> $r_1, r_2$: $$y = C_1 e^{r_1 x} + C_2 e^{r_2 x}$$',
    '!!<b>Same root twice</b> $r$: $$y = (C_1 + C_2 x)\\,e^{rx}$$ same as case 1 but the second term gets an extra $x$.',
    '!!<b>Complex roots</b> $\\alpha \\pm \\beta i$: $$y = e^{\\alpha x}\\left(C_1 \\cos \\beta x + C_2 \\sin \\beta x\\right)$$ $\\alpha$ = real part goes in the $e$, $\\beta$ = number with the $i$ goes inside cos and sin.',
    '<b>Memory pattern:</b> it\'s always $e^{\\text{root}\\cdot x}$. Repeated root → add an $x$. Complex root → real part in $e$, $i$ part makes cos + sin.',
    '<b>Which case?</b> Factorise. If it won\'t, check $b^2 - 4ac$: $> 0$ two roots, $= 0$ repeated, $< 0$ complex.'
  ]}
];
