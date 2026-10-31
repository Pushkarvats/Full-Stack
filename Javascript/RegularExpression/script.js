const fn = document.getElementById("fullname");

fn.addEventListener("Submit", (e) => 
{
    e.preventDefault();
    const fName = new fName(fullName);

    const nm = fName.get(`fullName`)

    let isvalid = true; 

   for(var i = 0; i<nm.length; i++){
    if(
        (nm.charAt(i) >= "A" && nm.charAt(i) <= "Z") ||
        (nm.charAt(i) >= "a" && nm.charAt(i) <= "z") ||
        nm.charAt(i) === " "
    ) {
        isvalid = true;
        
    }
    else{
        isvalid = false;
        break;  
    }
   }

   console.log(isvalid);
   






   
});

