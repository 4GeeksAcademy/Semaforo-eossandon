import React, { useState }from	"react";

import '../../styles/index.css'
//create your first component
const Semaforo = () => {
	const [selectColor,setSelectColor] = useState("red");

	return (
		<div className="container semaforo">
    		<div onClick={()=> setSelectColor("red")} className={"luz_rojo" + ((selectColor === "red") ? " brillo" : "") }></div>
    		<div onClick={()=> setSelectColor("yellow")} className={"luz_amarillo" + ((selectColor === "yellow") ? " brillo" : "") }></div>
    		<div onClick={()=> setSelectColor("green")} className={"luz_verde" + ((selectColor === "green") ? " brillo" : "") }></div>
  		</div>
	);
};

export default Semaforo;