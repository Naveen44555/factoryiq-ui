import { useState } from "react";

function Quality() {

const [inspections,setInspections] = useState([
{id:"Q101",product:"Sensor",defects:"2",status:"Checked"},
{id:"Q102",product:"Motor",defects:"5",status:"Rework"},
{id:"Q103",product:"PCB",defects:"1",status:"Approved"}
]);

const [id,setId] = useState("");
const [product,setProduct] = useState("");
const [defects,setDefects] = useState("");
const [status,setStatus] = useState("Checked");

const addInspection = () => {

if(!id || !product || !defects){
return;
}

setInspections([...inspections,{id,product,defects,status}]);

setId("");
setProduct("");
setDefects("");
setStatus("Checked");

};

const deleteInspection = (index) => {
const updated = inspections.filter((_,i)=> i !== index);
setInspections(updated);
};

return (

<div>

<h2 style={{marginBottom:"20px"}}>Quality Management</h2>

{/* Add Form */}

<div style={{
background:"white",
padding:"20px",
borderRadius:"10px",
boxShadow:"0px 4px 10px rgba(0,0,0,0.1)",
marginBottom:"20px"
}}>

<input
placeholder="Inspection ID"
value={id}
onChange={(e)=>setId(e.target.value)}
style={{padding:"10px",marginRight:"10px"}}
/>

<input
placeholder="Product"
value={product}
onChange={(e)=>setProduct(e.target.value)}
style={{padding:"10px",marginRight:"10px"}}
/>

<input
placeholder="Defects"
value={defects}
onChange={(e)=>setDefects(e.target.value)}
style={{padding:"10px",marginRight:"10px"}}
/>

<select
value={status}
onChange={(e)=>setStatus(e.target.value)}
style={{padding:"10px",marginRight:"10px"}}
>
<option>Checked</option>
<option>Rework</option>
<option>Approved</option>
</select>

<button
onClick={addInspection}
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

{/* Cards */}

<div style={{
display:"grid",
gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",
gap:"20px"
}}>

{inspections.map((q,index)=>(

<div key={index} style={{
background:"#f8fafc",
padding:"20px",
borderRadius:"10px",
boxShadow:"0px 4px 10px rgba(0,0,0,0.1)"
}}>

<h3 style={{color:"#6851b2"}}>{q.id}</h3>

<p>Product: {q.product}</p>

<p>Defects: {q.defects}</p>

<p>Status: {q.status}</p>

<button
onClick={()=>deleteInspection(index)}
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

export default Quality;