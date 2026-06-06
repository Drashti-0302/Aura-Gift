function recommendGift(){

    const recipient =
    document.getElementById("recipient").value;

    const occasion =
    document.getElementById("occasion").value;

    const budget =
    document.getElementById("budget").value;

    let gift = "";

    if(recipient==="friend"){
        gift = "Personalized Mug";
    }

    else if(recipient==="mother"){
        gift = "Jewelry Box";
    }

    else if(recipient==="father"){
        gift = "Wallet";
    }

    else if(recipient==="brother"){
        gift = "Wireless Earbuds";
    }

    else if(recipient==="sister"){
        gift = "Photo Frame";
    }

    document.getElementById("result").innerHTML =
    "Recommended Gift: " + gift;
}