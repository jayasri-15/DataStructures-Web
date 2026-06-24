let queue=[];

function displayQueue()
{
    let container=document.getElementById("queue");

    container.innerHTML="";

    queue.forEach(value =>
    {
        let box=document.createElement("div");

        box.className="box";

        box.innerHTML=value;

        container.appendChild(box);
    });
}

function enqueue()
{
    let value=document.getElementById("value").value;

    if(value!=="")
    {
        queue.push(value);

        displayQueue();
    }
}

function dequeue()
{
    if(queue.length>0)
    {
        queue.shift();

        displayQueue();
    }
}

function frontElement()
{
    if(queue.length>0)
    {
        alert("Front Element : "+queue[0]);
    }
    else
    {
        alert("Queue Empty");
    }
}