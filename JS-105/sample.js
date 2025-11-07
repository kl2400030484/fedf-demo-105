 document.getElementById("demo").innerHTML="<h1>Welcome</h1>";
    let x;
    x = prompt("enter x value");
    let num = parseInt(x);
    if(x>0)
    {
        document.getElementById("demo").innerText="positive";   
    }
    else{
        document.getElementById("demo").innerText="negative or zero";
    }