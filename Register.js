function nderroPassword(idInput){
   const input = document.getElementById(idInput);
   
    if(input.type === "password"){
        input.type = "text";
    }else{
        input.type = "password";
    }
}