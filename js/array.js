let arr = [];

function displayArray()
{
    let container = document.getElementById("array");

    container.innerHTML = "";

    arr.forEach(value =>
    {
        let box = document.createElement("div");

        box.className = "box";

        box.innerHTML = value;

        container.appendChild(box);
    });
}

function insertElement()
{
    let value = document.getElementById("value").value;

    if(value !== "")
    {
        arr.push(value);

        displayArray();
    }
}

function deleteElement()
{
    if(arr.length > 0)
    {
        arr.pop();

        displayArray();
    }
}

function searchElement()
{
    let value = document.getElementById("value").value;

    if(arr.includes(value))
    {
        alert("Element Found");
    }
    else
    {
        alert("Element Not Found");
    }
}