let stack=[];

function displayStack()
{
    let container=document.getElementById("stack");

    container.innerHTML="";

    for(let i=stack.length-1;i>=0;i--)
    {
        let box=document.createElement("div");

        box.className="box";

        box.innerHTML=stack[i];

        container.appendChild(box);
    }
}

function pushElement()
{
    let value=document.getElementById("value").value;

    if(value!=="")
    {
        stack.push(value);

        displayStack();
    }
}

function popElement()
{
    if(stack.length>0)
    {
        stack.pop();

        displayStack();
    }
}

function peekElement()
{
    if(stack.length>0)
    {
        alert("Top Element : "+stack[stack.length-1]);
    }
    else
    {
        alert("Stack Empty");
    }
}