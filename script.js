const pageSize = 10;
let currentPage = 1;

const data = [
"Alice","Bob","Charlie","David","Emma",
"Frank","Grace","Henry","Isabella","Jack",
"Kevin","Liam","Mia","Noah","Olivia",
"Paul","Quinn","Ryan","Sophia","Tom",
"Uma","Victor","Wendy","Xavier","Yara","Zane"
];

function fakeLogin(){
alert("Login button clicked (no backend)");
}

function renderTable(){

const tbody = document.querySelector("#dataTable tbody");
tbody.innerHTML = "";

let start = (currentPage-1)*pageSize;
let end = start + pageSize;

let pageItems = data.slice(start,end);

pageItems.forEach(name=>{
let row = document.createElement("tr");

row.innerHTML = `
<td>${name}</td>
<td><input type="checkbox" class="rowCheck"></td>
`;

tbody.appendChild(row);
});

renderPagination();
}

function renderPagination(){

const totalPages = Math.ceil(data.length/pageSize);
const container = document.getElementById("pagination");
container.innerHTML="";

for(let i=1;i<=totalPages;i++){

let btn = document.createElement("button");
btn.innerText = i;
btn.className="page-btn";

btn.onclick = ()=>{
currentPage = i;
renderTable();
};

container.appendChild(btn);
}
}

function toggleSelectAll(){

let checks = document.querySelectorAll(".rowCheck");

let allChecked = [...checks].every(c=>c.checked);

checks.forEach(c=>{
c.checked = !allChecked;
});
}

renderTable();