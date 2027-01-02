import sys
parts=sys.argv[1:] or ['c','p1','art2','d2','e2','p2','p3','p4','p5','p6']
a=open('a.html').read();b=open('b.html').read()
libs='''<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
'''
boot='''if(window.gsap&&window.ScrollTrigger)gsap.registerPlugin(ScrollTrigger);
if(!window.THREE){document.querySelector('main').insertAdjacentHTML('afterbegin','<p style="padding:2rem">3D libraries could not load. Please reload.</p>')}else{
'''
js='\n'.join(open(p+'.js').read() for p in parts)
open('../index.html','w').write(a+b+libs+'<script>\n'+boot+js+'\n}\n</script>\n')
open('check.js','w').write(boot+js+'\n}\n')
open('check2.js','w').write(js)
