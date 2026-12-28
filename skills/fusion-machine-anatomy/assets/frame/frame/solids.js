// Solids and pieces for machine.js. Shared by every machine: do not edit. Centimetres, +z up.
// const K = MachineSolids(THREE, paint, { cut: [from, to] }) gives the builders below, and K.done() is what build() returns.
(function(root) {
  root.MachineSolids = function(THREE, paint, { cut = [157.5, 292.5] } = {}) {
    const DEG=Math.PI/180, V=(x,y,z)=>new THREE.Vector3(x,y,z);
    const root3=new THREE.Group(), pieces=[];
    const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
    const unit=(deg)=>V(Math.cos(deg*DEG),Math.sin(deg*DEG),0);
    const shift=(x,y,z)=>new THREE.Matrix4().makeTranslation(x,y,z);
    const spin=(deg,x=0,z=0)=>new THREE.Matrix4().makeRotationZ(deg*DEG).setPosition(unit(deg).multiplyScalar(x).setZ(z));
    // True for an angle that the cutaway opens.
    const zone=(deg)=>{const q=(((deg-cut[0])%360)+360)%360;return q>0&&q<cut[1]-cut[0]};

    // ---------- Solids. Every builder returns position and normal only, with outward winding ----------
    function geometry(pos,idx){
      const g=new THREE.BufferGeometry();
      g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
      g.setIndex(idx);g.computeVertexNormals();return g;
    }
    function merge(list){
      const pos=[],nor=[],idx=[];
      for(const g of list){
        const p=g.attributes.position,n=g.attributes.normal,base=pos.length/3;
        for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));nor.push(n.getX(i),n.getY(i),n.getZ(i))}
        if(g.index)for(let i=0;i<g.index.count;i++)idx.push(base+g.index.getX(i));
        else for(let i=0;i<p.count;i++)idx.push(base+i);
        g.dispose();
      }
      const out=new THREE.BufferGeometry();
      out.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
      out.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));
      out.setIndex(idx);out.computeBoundingBox();out.computeBoundingSphere();return out;
    }
    const box=(x0,x1,y0,y1,z0,z1)=>{const g=new THREE.BoxGeometry(x1-x0,y1-y0,z1-z0).translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);g.deleteAttribute('uv');return g};
    // A flat outline [[y, z], ...] pushed along x from x0 to x1.
    function slab(poly,x0,x1){
      const g=new THREE.ExtrudeGeometry(new THREE.Shape(simple(poly,'slab').map(p=>new THREE.Vector2(...p))),{depth:x1-x0,bevelEnabled:false});g.deleteAttribute('uv');
      return g.applyMatrix4(new THREE.Matrix4().makeBasis(V(0,1,0),V(0,0,1),V(1,0,0)).setPosition(x0,0,0));
    }
    const drum=(r,len,seg=32)=>{const g=new THREE.CylinderGeometry(r,r,len,seg);g.deleteAttribute('uv');return g};
    const area=(p)=>p.reduce((s,[x,y],i)=>{const [u,v]=p[(i+1)%p.length];return s+x*v-u*y},0)/2;
    // An outline that crosses itself turns part of the solid inside out, and no picture check sees it. Say so at once:
    // a console error fails every check suite.
    function simple(poly,what){
      const n=poly.length,side=(a,b,c)=>Math.sign((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]));
      for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){
        if(i===0&&j===n-1)continue;
        const a=poly[i],b=poly[i+1],c=poly[j],d=poly[(j+1)%n];
        if(side(a,b,c)*side(a,b,d)<0&&side(c,d,a)*side(c,d,b)<0){
          console.error(what+': the outline crosses itself between points '+i+' and '+j+' ('+a.map(Math.round)+' and '+c.map(Math.round)+')');return poly;
        }
      }
      return poly;
    }
    const ccw=(p)=>area(p)<0?[...p].reverse():p;
    // A polygon in the R,Z plane turned about the axis. Open turns get flat end caps.
    function arc(poly,start=0,length=360,steps=Math.max(1,Math.ceil(length/3))){
      simple(poly,'arc');
      const p=ccw(poly),n=p.length,pos=[],idx=[];
      const put=([r,z],deg)=>pos.push(r*Math.cos(deg*DEG),r*Math.sin(deg*DEG),z);
      for(let j=0;j<n;j++){
        const base=pos.length/3;
        for(let k=0;k<=steps;k++){
          const deg=start+length*k/steps,b=base+2*k;put(p[j],deg);put(p[(j+1)%n],deg);
          if(k<steps)idx.push(b,b+2,b+1,b+1,b+2,b+3);
        }
      }
      if(length<360)for(const end of [0,1]){
        const base=pos.length/3;p.forEach(q=>put(q,start+length*end));
        for(const [a,b,c] of THREE.ShapeUtils.triangulateShape(p.map(q=>new THREE.Vector2(...q)),[]))
          idx.push(base+a,base+(end?c:b),base+(end?b:c));
      }
      return geometry(pos,idx);
    }
    const rect=(r0,r1,z0,z1,b=0)=>b?[[r0+b,z0],[r1-b,z0],[r1,z0+b],[r1,z1-b],[r1-b,z1],[r0+b,z1],[r0,z1-b],[r0,z0+b]]:[[r0,z0],[r1,z0],[r1,z1],[r0,z1]];
    // Curves: a Catmull-Rom line through the points, resampled evenly.
    function smooth(points,n,closed){
      const c=new THREE.CatmullRomCurve3(points.map(([x,y])=>V(x,y,0)),closed,'centripetal');
      return c.getSpacedPoints(n).slice(0,closed?n:n+1).map(p=>[p.x,p.y]);
    }
    // Move a line sideways, to its right when positive.
    function offset(line,d,closed){
      const n=line.length;
      return line.map(([x,y],i)=>{
        const a=line[closed?(i+n-1)%n:Math.max(0,i-1)],b=line[closed?(i+1)%n:Math.min(n-1,i+1)];
        const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [x+d*(b[1]-a[1])/l,y-d*(b[0]-a[0])/l];
      });
    }
    // Smooth revolved plate between two matching lines, `front` and `back`.
    function plate(f,b,start,length,steps=Math.max(1,Math.ceil(length/3))){
      const list=[],n=f.length;simple([...f,...[...b].reverse()],'plate');
      const skin=(line,flip)=>{
        const pos=[],idx=[];
        for(let k=0;k<=steps;k++){const a=(start+length*k/steps)*DEG;for(const [r,z] of line)pos.push(r*Math.cos(a),r*Math.sin(a),z)}
        for(let k=0;k<steps;k++)for(let j=0;j<n-1;j++){const q=k*n+j;flip?idx.push(q,q+1,q+n,q+1,q+n+1,q+n):idx.push(q,q+n,q+1,q+1,q+n,q+n+1)}
        return geometry(pos,idx);
      };
      const turn=area([...f,...[...b].reverse()])>0; // front runs counterclockwise around the section
      list.push(skin(f,!turn),skin(b,turn));
      for(const j of [0,n-1]){
        const pos=[],idx=[],first=(j===0)===turn;
        for(let k=0;k<=steps;k++){const a=(start+length*k/steps)*DEG;for(const [r,z] of [b[j],f[j]])pos.push(r*Math.cos(a),r*Math.sin(a),z)}
        for(let k=0;k<steps;k++){const q=2*k;first?idx.push(q,q+2,q+1,q+1,q+2,q+3):idx.push(q,q+1,q+2,q+1,q+3,q+2)}
        list.push(geometry(pos,idx));
      }
      for(const end of [0,1]){
        const a=(start+length*end)*DEG,pos=[],idx=[];
        for(let j=0;j<n;j++)for(const [r,z] of [f[j],b[j]])pos.push(r*Math.cos(a),r*Math.sin(a),z);
        for(let j=0;j<n-1;j++){const q=2*j;(end===1)===turn?idx.push(q,q+1,q+2,q+1,q+3,q+2):idx.push(q,q+2,q+1,q+1,q+2,q+3)}
        list.push(geometry(pos,idx));
      }
      return merge(list);
    }
    // A closed double skin with openings. `holes` are {t:[from,to] degrees, s:[from,to] indices}.
    function shell(inner,outer,angles,holes){
      const n=inner.length,m=angles.length-1,list=[];
      const hollow=(k,j)=>{const a=(angles[k]+angles[k+1])/2;return holes.some(h=>a>h.t[0]&&a<h.t[1]&&j>=h.s[0]&&j<h.s[1])};
      const at=(line,k,j)=>{const [r,z]=line[(j+n)%n],a=angles[k]*DEG;return [r*Math.cos(a),r*Math.sin(a),z]};
      for(const [line,flip] of [[outer,false],[inner,true]]){
        const pos=[],idx=[];
        for(let k=0;k<=m;k++)for(let j=0;j<=n;j++)pos.push(...at(line,k,j));
        for(let k=0;k<m;k++)for(let j=0;j<n;j++){
          if(hollow(k,j))continue;
          const q=k*(n+1)+j,w=n+1;flip?idx.push(q,q+1,q+w,q+1,q+w+1,q+w):idx.push(q,q+w,q+1,q+1,q+w,q+w+1);
        }
        list.push(geometry(pos,idx));
      }
      const pos=[],idx=[],quad=(a,b,c,d)=>{const q=pos.length/3;pos.push(...a,...b,...c,...d);idx.push(q,q+1,q+2,q,q+2,q+3)};
      for(let k=0;k<m;k++)for(let j=0;j<n;j++){
        if(hollow(k,j))continue;
        const solid=(a,b)=>a>=0&&a<m&&!hollow(a,(b+n)%n);
        if(!solid(k-1,j))quad(at(inner,k,j),at(outer,k,j),at(outer,k,j+1),at(inner,k,j+1));
        if(!solid(k+1,j))quad(at(outer,k+1,j),at(inner,k+1,j),at(inner,k+1,j+1),at(outer,k+1,j+1));
        if(!solid(k,j-1))quad(at(outer,k,j),at(inner,k,j),at(inner,k+1,j),at(outer,k+1,j));
        if(!solid(k,j+1))quad(at(inner,k,j+1),at(outer,k,j+1),at(outer,k+1,j+1),at(inner,k+1,j+1));
      }
      list.push(geometry(pos,idx));return merge(list);
    }
    // A closed loop in the R,Z plane with thickness across it. y0 and y1 give the two side faces at each radius.
    function hoop(line,d0,d1,y0,y1){
      const inside=simple(offset(line,d0,true),'hoop inside'),outside=simple(offset(line,d1,true),'hoop outside'),n=line.length,list=[];
      const strip=(p,q)=>{const pos=[],idx=[];for(let i=0;i<=n;i++)pos.push(...p(i%n),...q(i%n));for(let i=0;i<n;i++){const b=2*i;idx.push(b,b+1,b+2,b+1,b+3,b+2)}list.push(geometry(pos,idx))};
      const pt=(l,y)=>(i)=>{const [r,z]=l[i];return [r,y(r),z]};
      strip(pt(outside,y0),pt(outside,y1));strip(pt(inside,y1),pt(inside,y0));
      strip(pt(inside,y0),pt(outside,y0));strip(pt(outside,y1),pt(inside,y1));
      return merge(list);
    }
    // A rectangular duct along +x. Sections are [x, half width, half height] of the bore; t is the wall.
    function duct(sections,t){
      const pos=[],idx=[],quad=(a,b,c,d)=>{const q=pos.length/3;pos.push(...a,...b,...c,...d);idx.push(q,q+1,q+2,q,q+2,q+3)};
      const corner=([x,y,z],k,w)=>{const [a,b]=[[-1,-1],[1,-1],[1,1],[-1,1]][k%4];return [x,a*(y+w),b*(z+w)]};
      for(let k=0;k<4;k++){
        for(let i=0;i<sections.length-1;i++){
          const s=sections[i],e=sections[i+1];
          quad(corner(s,k,t),corner(s,k+1,t),corner(e,k+1,t),corner(e,k,t));
          quad(corner(s,k+1,0),corner(s,k,0),corner(e,k,0),corner(e,k+1,0));
        }
        const s=sections[0],e=sections[sections.length-1];
        quad(corner(s,k,0),corner(s,k+1,0),corner(s,k+1,t),corner(s,k,t));
        quad(corner(e,k+1,0),corner(e,k,0),corner(e,k,t),corner(e,k+1,t));
      }
      const g=geometry(pos,idx),p=g.attributes.position; // outward check: flip once if the volume is negative
      let vol=0;const a=V(),b=V(),c=V();
      for(let i=0;i<idx.length;i+=3){a.fromBufferAttribute(p,idx[i]);b.fromBufferAttribute(p,idx[i+1]);c.fromBufferAttribute(p,idx[i+2]);vol+=a.dot(b.cross(c))}
      if(vol<0){for(let i=0;i<idx.length;i+=3)[idx[i+1],idx[i+2]]=[idx[i+2],idx[i+1]];g.setIndex(idx);g.computeVertexNormals()}
      return g;
    }
    // A flat rectangular flange facing +x, with an optional opening and round holes.
    function flange(x,t,hy,hz,open,holes){
      const sh=new THREE.Shape([[-hy,-hz],[hy,-hz],[hy,hz],[-hy,hz]].map(p=>new THREE.Vector2(...p)));
      if(open)sh.holes.push(new THREE.Path([[-open[0],-open[1]],[-open[0],open[1]],[open[0],open[1]],[open[0],-open[1]]].map(p=>new THREE.Vector2(...p))));
      for(const [y,z,r] of holes||[]){const h=new THREE.Path();h.absarc(y,z,r,0,2*Math.PI,true);sh.holes.push(h)}
      const g=new THREE.ExtrudeGeometry(sh,{depth:t,bevelEnabled:false,curveSegments:8});g.deleteAttribute('uv');
      return g.applyMatrix4(new THREE.Matrix4().makeBasis(V(0,1,0),V(0,0,1),V(1,0,0)).setPosition(x,0,0));
    }
    // A straight bar between two points, `w` wide and `h` high.
    function bar(p,q,w,h){
      const a=V(...p),b=V(...q),x=b.clone().sub(a),len=x.length();x.normalize();
      const y=V(0,0,1).cross(x);if(y.lengthSq()<1e-6)y.set(-p[1],p[0],0);y.normalize();
      return box(0,len,-w/2,w/2,-h/2,h/2).applyMatrix4(new THREE.Matrix4().makeBasis(x,y,x.clone().cross(y)).setPosition(a));
    }

    // ---------- Pieces ----------
    // piece(part, label, degrees, {dx, dy, dz: where it goes when exploded; out, lift: how far it stands off when
    // inspected; front: gone in the cutaway; best: the one "Take apart" opens}). add() puts one solid on it:
    // add(piece, geometry, tone, sub-part name, {ex: [x, y, z] it travels when taken apart}). inst() repeats a solid.
    function piece(part,label,deg,o={}){
      const parent=new THREE.Group();parent.rotation.z=deg*DEG;root3.add(parent);
      const g=new THREE.Group();
      Object.assign(g.userData,{part,label,apart:V(o.dx||0,o.dy||0,o.dz||0),detach:V(o.out||0,0,o.lift||0),front:!!o.front,best:!!o.best});
      parent.add(g);pieces.push(g);return g;
    }
    function tag(pc,m,sub,o={}){m.userData.sub=sub;m.userData.ex=V(...(o.ex||[0,0,0]));if(o.mode)m.userData.mode=o.mode;pc.add(m);return m}
    const add=(pc,g,tone,sub,o)=>tag(pc,paint(g,tone,{part:pc.userData.part}),sub,o);
    const inst=(pc,g,tone,at,sub,o)=>tag(pc,paint.instanced(g,tone,at,{part:pc.userData.part}),sub,o);
    // A full ring whose near part disappears in the cutaway.
    function parted(pc,poly,tone,sub,o={}){
      add(pc,arc(poly,cut[1]-360,360-(cut[1]-cut[0])),tone,sub,{...o,mode:'back'});add(pc,arc(poly,cut[0],cut[1]-cut[0]),tone,sub,{...o,mode:'front'});
    }
    const partedAt=(pc,g,tone,angles,sub)=>{for(const front of [false,true]){const list=angles.filter(a=>zone(a)===front);if(list.length)inst(pc,g,tone,list.map(a=>spin(a)),sub,{mode:front?'front':'back'})}};
    // The plasma of frame/plasma.js as a piece, from the same numbers as its glow.
    function plasma(shape,label='Confined volume',o={lift:40}){const pc=piece('plasma',label,0,o);add(pc,shape.solid(THREE,{geometry,merge,arc,offset}),'plasma','Plasma boundary');return pc}

    // Call last. `assembly` maps each part of DOCS.ASSEMBLY to the way it moves when the assembly comes apart.
    function done(assembly={}){
      // Drop triangles without area, once per shared buffer.
      const seen=new Set(),a=V(),b=V(),c=V();
      root3.traverse(m=>{
        if(!m.isMesh||seen.has(m.geometry))return;
        const g=m.geometry,p=g.attributes.position,ix=g.index?.array,n=ix?.length??p.count,keep=[];seen.add(g);
        for(let j=0;j<n;j+=3){
          const [x,y,z]=ix?[ix[j],ix[j+1],ix[j+2]]:[j,j+1,j+2];
          a.fromBufferAttribute(p,x);b.fromBufferAttribute(p,y).sub(a);c.fromBufferAttribute(p,z).sub(a);
          const s=b.lengthSq()*c.lengthSq();if(s-b.dot(c)**2>s*1e-9)keep.push(x,y,z);
        }
        if(keep.length!==n)g.setIndex(keep);
      });
      return {root:root3,pieces,assembly:Object.fromEntries(Object.entries(assembly).map(([k,v])=>[k,V(...v)]))};
    }
    return {D2R:DEG,V,seq,unit,shift,spin,zone,geometry,merge,simple,box,slab,drum,area,ccw,arc,rect,smooth,offset,plate,shell,hoop,duct,flange,bar,piece,tag,add,inst,parted,partedAt,plasma,done,root:root3,pieces};
  };
})(globalThis);
