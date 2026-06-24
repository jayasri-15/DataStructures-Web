let tree=[];

function displayTree()
{
    let container=document.getElementById("tree");

    container.innerHTML="";

    tree.forEach(node =>
    {
        let box=document.createElement("div");

        box.className="box";

        box.innerHTML=node;

        container.appendChild(box);
    });
}

function insertNode()
{
    let value=document.getElementById("value").value;

    if(value!=="")
    {
        tree.push(value);

        displayTree();
    }
}

function preorder()
{
    document.getElementById("result").innerHTML =
    "Preorder : " + tree.join(" ");
}

function inorder()
{
    let sorted=[...tree].sort((a,b)=>a-b);

    document.getElementById("result").innerHTML =
    "Inorder : " + sorted.join(" ");
}

function postorder()
{
    let reversed=[...tree].reverse();

    document.getElementById("result").innerHTML =
    "Postorder : " + reversed.join(" ");
}