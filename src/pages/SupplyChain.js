import { useState } from "react";

function SupplyChain() {

const [items,setItems] = useState([
{item:"Chips",supplier:"Intel",stock:"500",status:"Available"},
{item:"PCB",supplier:"Foxconn",stock:"20",status:"Low"},
{item:"Sensors",supplier:"Samsung",stock:"150",status:"Available"}
]);

const [item,setItem] = useState("");
const [supplier,setSupplier] = useState("");
const [stock,setStock] = useState("");
const [status,setStatus] = useState("Available");

const addItem = () => {

if(!item || !supplier || !stock){
return;
}

setItems([...items,{item,supplier,stock,status}]);

setItem("");
setSupplier("");
setStock("");
setStatus("Available");

};

const deleteItem = (index) => {
const updated = items.filter((_,i)=> i !== index);
setItems(updated);
};

return (

<div>

<h2 style={{marginBottom:"20px"}}>Supply Chain</h2>

{/* Add Form */}

<div style={{
background:"white",
padding:"20px",
borderRadius:"10px",
boxShadow:"0px 4px 10px rgba(0,0,0,0.1)",
marginBottom:"20px"
}}>

<input
placeholder="Item"
value={item}
onChange={(e)=>setItem(e.target.value)}
style={{padding:"10px",marginRight:"10px"}}
/>

<input
placeholder="Supplier"
value={supplier}
onChange={(e)=>setSupplier(e.target.value)}
style={{padding:"10px",marginRight:"10px"}}
/>

<input
placeholder="Stock"
value={stock}
onChange={(e)=>setStock(e.target.value)}
style={{padding:"10px",marginRight:"10px"}}
/>

<select
value={status}
onChange={(e)=>setStatus(e.target.value)}
style={{padding:"10px",marginRight:"10px"}}
>
<option>Available</option>
<option>Low</option>
<option>Out of Stock</option>
</select>

<button
onClick={addItem}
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

{/* Table */}

<table style={{
width:"100%",
borderCollapse:"collapse",
textAlign:"center"
}}>

<thead style={{background:"#e5e7eb"}}>
<tr>
<th style={{padding:"10px"}}>Item</th>
<th style={{padding:"10px"}}>Supplier</th>
<th style={{padding:"10px"}}>Stock</th>
<th style={{padding:"10px"}}>Status</th>
<th style={{padding:"10px"}}>Action</th>
</tr>
</thead>

<tbody>

{items.map((data,index)=>(
<tr key={index} style={{borderBottom:"1px solid #ddd"}}>

<td style={{padding:"10px"}}>{data.item}</td>
<td style={{padding:"10px"}}>{data.supplier}</td>
<td style={{padding:"10px"}}>{data.stock}</td>
<td style={{padding:"10px"}}>{data.status}</td>

<td>
<button
onClick={()=>deleteItem(index)}
style={{
background:"#ef4444",
color:"white",
border:"none",
padding:"6px 10px",
borderRadius:"6px"
}}
>
Delete
</button>
</td>

</tr>
))}

</tbody>

</table>

</div>

);
}

export default SupplyChain;