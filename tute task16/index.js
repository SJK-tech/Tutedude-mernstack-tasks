const students= [
    { Name: "Slob", Marks: 90, Class: 7, Address: "India"},
    { Name: "May", Marks: 87, Class: 8, Address: "India"},
    { Name: "Mary", Marks: 50, Class: 9, Address: "India"},
    { Name: "Freya", Marks: 40, Class: 7, Address: "India"},
    { Name: "Shreya", Marks: 99, Class: 7, Address: "India"},
    { Name: "Sam", Marks: 9, Class: 7, Address: "India"},
    { Name: "Sammuel", Marks: 12, Class: 8, Address: "India"},
    { Name: "Fatima", Marks: 73, Class: 9, Address: "India"},
    { Name: "Jacob", Marks: 49, Class: 9, Address: "India"},
    { Name: "Bawow", Marks: 37, Class: 6, Address: "India"},
]

const container= document.getElementById("cardcontainer");
const searchip=document.querySelector(".search");
const searchbt=document.querySelector(".searchbtn");

function renderCards(list){
container.innerHTML= list.map((s) => `
    <div class="studentcard">
       <p>Name: ${s.Name}</p>
       <p>Marks: ${s.Marks}</p>
       <p>Class: ${s.Class}</p>
       <p>Address: ${s.Address}</p>
    </div>
    `).join("");
}

renderCards(students);

searchbt.addEventListener("click", () => {
   const query = searchip.value.toLowerCase().trim();
   const ans = students.filter( s =>{
   return s.Name.toLowerCase().startsWith(query)
   });
   renderCards(ans)
});

