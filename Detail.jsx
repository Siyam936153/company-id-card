import {useEffect,useState} from "react";
function Detail(){
    const [companyname, setcompanyName]=useState("");
    const [name, setName]=useState("");
    const [position, setPosition]=useState("");
    const [mobile, setMobile]=useState("");
    const [email, setEmail]=useState("");
    const [website, setWebsite]=useState("");
    const [address, setAddress]=useState("");
    const save=()=>{
        if(companyname){
            localStorage.setItem("Username",companyname);
        }
        const saveName=localStorage.getItem("Username");
        if(saveName){
            setValue(saveName);
        }
    };
    useEffect(()=>{
        console.log("companyname update:",companyname);
    },[companyname]);
    return(
        <div>
            <h1>Company Details</h1>
            <p>Company Name:<input type="text" value={companyname} onChange={(e)=>setcompanyName(e.target.value)}/></p>
            <p>Name:<input type="text" value={name} onChange={(e)=>setName(e.target.value)}/></p>
            <p>Position:<input type="text" value={position} onChange={(e)=>setPosition(e.target.value)}/></p>
            <p>Mobile:<input type="number" value={mobile} onChange={(e)=>setMobile(e.target.value)}/></p>
            <p>Email:<input type="email" value={email} onChange={(e)=>setEmail(e.target.value)}/></p>
            <p>Website:<input type="url" value={website} onChange={(e)=>setWebsite(e.target.value)}/></p>
            <p>Address:<input type="text" value={address} onChange={(e)=>setAddress(e.target.value)}/></p>
            <button onClick={save}>submit</button>
            <div id="color">
                 <div id="fond">
                <h1>CompanyName:{companyname}</h1>
            </div>
            <div id="id">
            <p>{photo}</p>
            <p>name:{name}</p>
            <p>position:{position}</p>
            <p>mobile:{mobile}</p>
            <p>email:{email}</p>
            <p>address:{address}</p>
            </div>
            <div id="web">
            <p>website:{website}</p>
            </div>
            </div>
           </div>
    )
}
export default Detail;