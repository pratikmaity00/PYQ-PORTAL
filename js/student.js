
// CLAER BTN
let clr = document.querySelector('#clear')
clr.addEventListener('click', () => {
  let res = document.querySelector("#result");
  res.innerHTML = 'Filter Again !'
  res.classList.add('text-center')
})

// FETCH PAPAERDB
let db = JSON.parse(localStorage.getItem("papersdb")) || [];

// FILTER PAPAER AND SHOW DATA
let uploadForm = document.querySelector("#fetchForm");
uploadForm.addEventListener('submit', (e) => {
  e.preventDefault();

  let courseName = document.querySelector("#course").value;
  let streamName = document.querySelector("#stream").value;
  let semesterNo = document.querySelector("#semester").value;
  let year = document.querySelector("#year").value.trim();

  let matchedArr = db.filter(obj => {
    return (
      courseName === obj.courseName && 
      streamName === obj.streamName && 
      semesterNo === obj.semesterNo && 
      year === obj.year
    );
  });

  if(matchedArr.length > 0 ) {
    display(matchedArr);
  }else {
    let res = document.querySelector("#result");
    res.innerHTML = "Sorry  No Data Found. !";
    res.classList.add('text-center')
  }

});

function display(arr) {
  let res = document.querySelector("#result");
  res.innerHTML = "";

  arr.forEach((obj) => {
    let resItem = document.createElement("div");
  
    resItem.innerHTML = `
       <div class="rounded-lg bg-pink-100 p-4 flex flex-col gap-3 md:gap-0 md:flex-row md:justify-between">
                        <ul class="flex flex-col gap-3 md:flex-row">
                            <li class="bg-lime-300 px-4 py-2 rounded-md text-md font-medium">${obj.courseName}</li>
                            <li class="bg-amber-300 px-4 py-2 rounded-md text-md font-medium">${obj.streamName}</li>
                            <li class="bg-red-300 px-4 py-2 rounded-md text-md font-medium">SEM - ${obj.semesterNo}</li>
                            <li class="bg-indigo-300 px-4 py-2 rounded-md text-md font-medium">${obj.subject}</li>
                            <li class="bg-green-300 px-4 py-2 rounded-md text-md font-medium">${obj.year}</li>
                        </ul>
                        <a href="${obj.file}" target="_blank" class="bg-indigo-500 text-white px-4 py-2 rounded-md text-md font-medium hover:bg-indigo-600 transition"><span>Download</span> <span><i class="ri-file-download-line"></i></span></a>
                    </div>
    `;

    res.appendChild(resItem);
  });
}

// FUNCTION TO FETCH ALL TIME 
function show() {
  let res = document.querySelector("#result");
  res.innerHTML = "";

  db.forEach((obj) => {
    let resItem = document.createElement("div");
  
    resItem.innerHTML = `
       <div class="rounded-lg bg-pink-100 p-4 flex flex-col gap-3 md:gap-0 md:flex-row md:justify-between">
                        <ul class="flex flex-col gap-3 md:flex-row">
                            <li class="bg-lime-300 px-4 py-2 rounded-md text-md font-medium">${obj.courseName}</li>
                            <li class="bg-amber-300 px-4 py-2 rounded-md text-md font-medium">${obj.streamName}</li>
                            <li class="bg-red-300 px-4 py-2 rounded-md text-md font-medium">SEM - ${obj.semesterNo}</li>
                            <li class="bg-indigo-300 px-4 py-2 rounded-md text-md font-medium">${obj.subject}</li>
                            <li class="bg-green-300 px-4 py-2 rounded-md text-md font-medium">${obj.year}</li>
                        </ul>
                        <a href="${obj.file}" target="_blank" class="bg-indigo-500 text-white px-4 py-2 rounded-md text-md font-medium hover:bg-indigo-600 transition"><span>Download</span> <span><i class="ri-file-download-line"></i></span></a>
                    </div>
    `;

    res.appendChild(resItem);
  });
}
show()