function generateTable(){

    let number = document.getElementById("number").value;
    let result = document.getElementById("result");

    result.innerHTML = "";

    if(number==""){
        alert("Please enter a number.");
        return;
    }

    for(let i=1; i<=10; i++){

        result.innerHTML +=
        `<div class="table-row">
            ${number} × ${i} = ${number*i}
        </div>`;
    }

}