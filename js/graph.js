let vertices=[];

function displayGraph()
{
    let container=document.getElementById("graph");

    container.innerHTML="";

    vertices.forEach(vertex =>
    {
        let box=document.createElement("div");

        box.className="box";

        box.innerHTML=vertex;

        container.appendChild(box);
    });
}

function addVertex()
{
    let value=document.getElementById("vertex").value;

    if(value!=="")
    {
        vertices.push(value);

        displayGraph();
    }
}

function bfs()
{
    document.getElementById("graphResult").innerHTML =
    "BFS : " + vertices.join(" → ");
}

function dfs()
{
    let order=[...vertices].reverse();

    document.getElementById("graphResult").innerHTML =
    "DFS : " + order.join(" → ");
}