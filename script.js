const userContainer = document.getElementById("user-container");

async function getUsers() {
    try {
        const response = await fetch("https://fakestoreapi.com/users");

        if (!response) {
            throw new Error("Data Fetching Failed");
        }

        const users = await response.json();


        userContainer.innerHTML = "";

        users.forEach(data => {
            // console.log(users);

            const card = `<div class="col-sm-6 col-md-4 col-lg-3">  
            <div class="card shadow-sm h-100 text-center">
        <h3 class="text-center p-4 bg-light border-bottom"><i class="bi bi-person-circle fs-1"></i></h3>
            <div class="card-body">
            <h4 class="fw-bold mb-2">  ${data.username}</h4>
            <p class="mb-2"><span class="fw-bold">Email :</span> ${data.email}</p>
            <p class="mb-2"><span class="fw-bold">Phone :</span> ${data.phone}</p>
 <p  class="mb-0"><span class="fw-bold">Address :</span> ${data.address.number},${data.address.city},${data.address.street}</p>
            </div>
            <p class="bg-secondary mb-0 text-light"><small>www.employeedata.com</small></p>
            </div>
            </div>`


            userContainer.innerHTML += card;

        })




    }
    catch (err) {
        console.log(err);
    }
}
getUsers() 
