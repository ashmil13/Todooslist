
import React, { useState } from "react";


export const Todo = () => {
    const [data, setData] = useState([]);
    const [input, setInput] = useState("");
    const [editInput, setEditinput] = useState("");
    const [editId, setEditId] = useState(null); 
    const [tempData, setTempdata] = useState([]); 


    const onHandleChanging = (e) => setInput(e.target.value);

   
    const HandleAdd = () => {
        if (!input.trim()) return;
        const newItem = { tittle: input, isCom: false};
        const updatedList = [...data, newItem];
        setData(updatedList);
        setTempdata(updatedList);
        setInput("");
    };


    const Dlt = (id) => {
        const filtered = tempData.filter((item) => item.id !== id);
        setData(filtered);
        setTempdata(filtered);
    };

  
    const Com = (id) => {
        const updated = tempData.map((item) =>
            item.id === id ? { ...item, isCom: !item.isCom } : item
        );
        
        setData(updated);
        setTempdata(updated);

    
    };

 
    const Edt = (id) => {
        const itemToEdit = tempData.find((item) => item.id === id);
        setEditinput(itemToEdit.tittle);
        setEditId(id);

    };


    const sub = () => {
        const updated = tempData.map((item) =>
            item.id === editId ? { ...item, tittle: editInput } : item
        );
        setData(updated);
        setTempdata(updated);
        setEditinput("");
       
    };


    const All = () => setData(tempData);
    const Pending = () => setData(tempData.filter((val) => !val.isCom));
    const Completed = () => setData(tempData.filter((val) => val.isCom));

    return (
        <div >
            <div >
                <label htmlFor="">content</label>
                <input  type="text" value={input} onChange={onHandleChanging} placeholder="" />
                <button onClick={HandleAdd}>submit</button>

                {editId !== null && (
                    <div>
                        <input type="text"  value={editInput} onChange={(e) => setEditinput(e.target.value)} />
                        <button onClick={sub}>Submit</button>

                    </div>
                )}
            </div>

      

            <div >
                <button  onClick={All}>All</button>
                <button  onClick={Completed}>Completed</button>
                <button onClick={Pending}>Pending</button>
                
                

            </div>

            <div>
                {data.map((value) => (
                    <div  key={value.id}> 
                        <div >
                            <span>{value.isCom ? <del>{value.tittle}</del> : value.tittle}</span>
                        </div>
                        <div >
                            <button  onClick={() => Dlt(value.id)}>delete</button>
                            
                       
                            {editId !== value.id && (
                                <button  onClick={() => Com(value.id)}>
                                    {value.isCom ? "Completed" : "Complete"}
                                   
                                </button>
                            )}

                            {!value.isCom && (
                                <button  onClick={() => Edt(value.id)}>edit</button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};