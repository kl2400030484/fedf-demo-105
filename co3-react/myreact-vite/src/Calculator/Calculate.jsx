import "./calculate.css";
import { useState } from "react";
function Calculate(){

    const [total,setTotal] = useState("");
    const [cal,setCal] = useState(0);
    const [operator,setOperator] = useState("");

    function handleclick(num){
        setTotal(total+num);
    }
    function handleoperator(op){
        setCal(total);
        setTotal("");
        setOperator(op);
    }
    function handletotal(){
        let result = 0;
        const num1 = parseFloat(cal);
        const num2 = parseFloat(total);
        if (operator === "+") result = num1 + num2;
        else if (operator === "-") result = num1 - num2;
        else if (operator === "*") result = num1 * num2;
        else if (operator === "/") result = num1 / num2;

        setTotal(result.toString());
    }
    

    return(
        <div className="outer">
            <input type="number" className="total" value={total} readOnly/>
            <div className="values">
                <button className="val" onClick={()=>handleclick(1)}>1</button>
                <button className="val" onClick={()=>handleclick(2)}>2</button>
                <button className="val" onClick={()=>handleclick(3)}>3</button>
                <button className="val" onClick={()=>handleclick(4)}>4</button>
                <button className="val" onClick={()=>handleclick(5)}>5</button>
                <button className="val" onClick={()=>handleclick(6)}>6</button>
                <button className="val" onClick={()=>handleclick(7)}>7</button>
                <button className="val" onClick={()=>handleclick(8)}>8</button>
                <button className="val" onClick={()=>handleclick(9)}>9</button>
            </div>
            <div className="operators">
                <button className="opp" onClick={()=>handleoperator("+")}>+</button>
                <button className="opp" onClick={()=>handleoperator("-")}>-</button>
                <button className="opp" onClick={()=>handleoperator("*")}>*</button>
                <button className="opp" onClick={()=>handleoperator("/")}>/</button>
                <button className="opp" onClick={()=>handletotal()}>=</button>
            </div>
            <button className="but-tot">Total:{total}</button>
        </div>
    );
}
export default Calculate;