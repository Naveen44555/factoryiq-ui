import { useState } from "react";

function Production() {

const [lines,setLines] = useState([
{line:"Line A",units:"1200",defects:"10"},
{line:"Line B",units:"950",defects:"6"},
{line:"Line C",units:"800",defects:"4"}
]);

const [line,setLine] = useState("");
const [units,setUnits] = useState("");
const [defects,setDefects] = useState("");

const addLine = () => {

if(!line || !units || !defects){
return;
}

setLines([...lines,{line,units,defects}]);

setLine("");
setUnits("");
setDefects("");

};

const deleteLine = (index) => {
const updated = lines.filter((_,i)=> i !== index);
setLines(updated);
};

return (

<div>

<h2 style={{marginBottom:"20px"}}>Production</h2>

{/* Add Form */}

<div style={{
background:"white",
padding:"20px",
borderRadius:"10px",
boxShadow:"0px 4px 10px rgba(0,0,0,0.1)",
marginBottom:"20px"
}}>

<input
placeholder="Line"
value={line}
onChange={(e)=>setLine(e.target.value)}
style={{padding:"10px",marginRight:"10px"}}
/>

<input
placeholder="Units Produced"
value={units}
onChange={(e)=>setUnits(e.target.value)}
style={{padding:"10px",marginRight:"10px"}}
/>

<input
placeholder="Defects"
value={defects}
onChange={(e)=>setDefects(e.target.value)}
style={{padding:"10px",marginRight:"10px"}}
/>

<button
onClick={addLine}
style={{
padding:"10px 15px",
background:"#6851b2",
color:"white",
border:"none",
borderRadius:"6px"
}}
>
Add
</button>

</div>

{/* Production Cards */}

<div style={{
display:"grid",
gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",
gap:"20px"
}}>

{lines.map((p,index)=>(

<div key={index} style={{
background:"#f8fafc",
padding:"20px",
borderRadius:"10px",
boxShadow:"0px 4px 10px rgba(0,0,0,0.1)"
}}>

<h3 style={{color:"#6851b2"}}>{p.line}</h3>

<p>Units Produced: {p.units}</p>

<p>Defects: {p.defects}</p>

<button
onClick={()=>deleteLine(index)}
style={{
marginTop:"10px",
background:"#ef4444",
color:"white",
border:"none",
padding:"6px 12px",
borderRadius:"6px"
}}
>
Delete
</button>

</div>

))}

</div>

</div>

);
}

export default Production;