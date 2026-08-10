import React, {  useState,useEffect } from 'react'
import axios from 'axios';

function Patients() {
    const [Patients,setPatients]=useState([])
    const[search,setSearch]=useState("")
    const[deBouncingsearch,setDebouncingSearch]=useState('')
    // set timeout(500-search),cleartimeout(clearfunc)-time=no api calls decreases 
    useEffect(()=>{
        let trigger=setTimeout(()=>{
            setDebouncingSearch(search)

        },500)
        return()=>clearTimeout(trigger)

    },[search])
    async function fetchData(){
        try{
            let res=await axios.get("https://doc-back.onrender.com/patients")
            console.log(res.data)
            setPatients(res.data)



        }
        catch(error){
            console.log(error)
        

        }
        finally{
            console.log("end")

        }

    }

    // useEffect(()=>{fetchData()},[patients])
    useEffect(() => { fetchData() }, [Patients])
    const filteredPatients=Patients.filter((patientinfo)=>{
    let query=deBouncingsearch.toLocaleLowerCase()
        return patientinfo.name.toLocaleLowerCase().includes(query.toLocaleLowerCase())||
        patientinfo.doctor?.name.toLocaleLowerCase().includes(query.toLocaleLowerCase())||
        String(patientinfo.weight).includes(search)||
        patientinfo.gender.toLocaleLowerCase().includes(query.toLocaleLowerCase())||
        patientinfo.disease.toLocaleLowerCase().includes(query.toLocaleLowerCase())||
        String(patientinfo.age).includes(search)
    })
  return (
    <div>


        <center>
            <input type="text" placeholder='enter patient name ' value={search} onChange={(e)=>setSearch(e.target.value)} />
            <br /> 
            {search}

        </center>
       {
        Patients.length===0?(
            <>
            <h1>patients data is not available</h1></>
        ):
        (
            <>
            <h1>patients information </h1 >
          <div id='hms'> 
             {
                filteredPatients.map((v,i)=>(
                    <div key={v.id}>
                        <h2>patient name:{v.name}</h2>
                        <h3>weight:{v.weight}</h3>
                        <h3>gender:{v.gender}</h3>
                        <h4>age:{v.age}</h4>
                        <p>disease:{v.disease}</p>
                        <h3>doctorname:{v.doctor?.name}</h3>

                    </div>
                ))
            }</div>
            </>
        )
       }
      
    </div>
  )
}

export default Patients
 






