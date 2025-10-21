const button = document.querySelector(".button");
button.addEventListener("click",(e)=>{
    const targetUrl = document.querySelector(".targetUrl").value;
    const mail = document.querySelector(".mail").value;
    const password = document.querySelector(".password").value;
    const apikey = "e9f1ae4c4470f29a92c0168dc42b13637cc332692103f23e626bc2b016f66603";

    const uuid = crypto.randomUUID();

    payload = {
        "email":mail,
        "password":password,
        "uuid":uuid,
        "api_key":apikey
    }

    fetch("https://api.yay.space/v2/users/login_with_email",
        {
            method:"POST",
            headers: { "Content-Type": "application/json" },
            body:JSON.stringify(payload)
        }
    ).then(res=>res.json())
    .then(data=>console.log(data))
    

});