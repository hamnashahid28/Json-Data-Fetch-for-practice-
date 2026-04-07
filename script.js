fetch("data.json")
.then (response => response.json())
.then (data =>{
var container = document.getElementById("card-container");
data.forEach(person =>{
    var card =`
    <div class="col-md-4 mb-3">
          <div class="card" style="border-radius:10px;" "border: solid 5px black;">
            <img src="${person.image}" class="card-img-top" height="250px" width ="150px" style="border-radius:10px;">
            <div class="card-body">
              <h5 class="card-title">${person.Name}</h5>
              <p class="card-text">Id: ${person.Id}</p>
              <p class="card-text">Email: ${person.email}</p>
              <p class="card-text">Age: ${person.Age}</p>
              <p class="card-text">BatchCode: ${person.Batch}</p>
            </div>
          </div>
        </div>
      `;
        container.innerHTML += card;
})
})