let list=[];

function displayList()
{
    let s="";

    for(let i=0;i<list.length;i++)
    {
        s+=list[i]+" → ";
    }

    s+="NULL";

    document.getElementById("list").innerHTML=s;
}

function insertEnd()
{
    let value=document.getElementById("value").value;

    if(value!="")
    {
        list.push(value);
        displayList();
    }
}

function deleteNode()
{
    if(list.length>0)
    {
        list.pop();
        displayList();
    }
}