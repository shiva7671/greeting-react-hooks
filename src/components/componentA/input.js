import {useState} from "react"
import {InputContainer,NameInput,GreetingMsg,InputText} from "./styledComponents.js"

const Greeting=()=>{
    const [name,setName]=useState("")
    console.log("component re-rendered")
    console.log(name)
    const onChangeName=(event)=>{
        setName(event.target.value)
    }
    return(
        <InputContainer>
            <NameInput type="text" placeholder="Your Name" value={name} onChange={onChangeName}/>
            <GreetingMsg>Hello<InputText>{name}!</InputText></GreetingMsg>
        </InputContainer>
    )
}
export default Greeting