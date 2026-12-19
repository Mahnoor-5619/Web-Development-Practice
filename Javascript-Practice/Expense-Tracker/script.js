let expenses=[];
    try{
    expenses= JSON.parse(localStorage.getItem("Expenses:")) || [];
    }catch(error){
        console.log("something wrong",error);
    }
    const input1= document.getElementById("input1");
    const input2= document.getElementById("input2");
    const btn= document.getElementById("btn");
    const listArea= document.getElementById("listArea");
    const totalSpending= document.getElementById("totalSpending");
    const urgent= document.getElementById("urgent");

    function showOnPage(input){
        const list= document.createElement("li");
        const delBtn= document.createElement("button");
        delBtn.textContent= "Delete";
        const span= document.createElement("span");
        span.textContent= input.category+": "+input.amount;
        list.appendChild(span);
        list.appendChild(delBtn);
        listArea.appendChild(list);

    }

    function takeTask(){
        if(input1.value.trim()===""|| input2.value.trim()===""){
            return;
        }
        if(Number(input2.value)<=0){
            return;
        }
        const track={
            category: input1.value ,
            amount: Number(input2.value)
        };
        showOnPage(track);
        expenses.push(track);
        calculateTotal();
        browserStorage();
        input1.value="";
        input2.value="";
    }
    function deleteTask(event){
        if(event.target.tagName==="BUTTON"){
            const posiList= event.target.parentElement;
            const list= Array.from(listArea.children).indexOf(posiList);
            expenses.splice(list,1);
            browserStorage();
            calculateTotal();
            posiList.remove();
        }
    }
    function calculateTotal(){
        let count=0;
        for(let i=0; i<expenses.length; i++){
           count=count+expenses[i].amount; 
        }
          totalSpending.textContent="Total Spending: "+count;
    }
    function browserStorage(){
        try{
        localStorage.setItem("Expenses:",JSON.stringify(expenses));
        urgent.textContent=""; //If setItem works, the code reaches the empty line, which removes an old warning.
        }catch(error){
    console.log("save failed", error);
    urgent.textContent = "Could not save your expenses. They may be lost after refresh.";
}
    }
    btn.addEventListener("click",takeTask);
    listArea.addEventListener("click",deleteTask);
    for(const takeExpense of expenses){
        showOnPage(takeExpense);
    }
    calculateTotal();