// CRUD -> CREATE, READ, UPDATE, DELETE

// INPUT FILELDS
let courseName = document.querySelector("#course");
let streamName = document.querySelector("#stream");
let semesterNo = document.querySelector("#semester");
let year = document.querySelector("#year");
let subject = document.querySelector("#subject");
let file = document.querySelector("#file");
let submitBtn = document.querySelector("#submitBtn");

// UPLOAD ALL DATA INTO LOCAL STORAGE
let uploadForm = document.querySelector("#uploadForm");

// EDIT VARIABLES
let isEdit = false;
let editId = null;
uploadForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // LOCAL STORAGE SETUP
  let db = JSON.parse(localStorage.getItem("papersdb")) || [];

  let id = Date.now();

  if (isEdit) {
    let index = db.findIndex((obj) => obj.paperId === editId);
    let oldObjInstance = db[index];

    db[index] = {
      ...oldObjInstance,
      courseName: courseName.value,
      streamName: streamName.value,
      semesterNo: semesterNo.value,
      year: year.value.trim(),
      subject: subject.value.trim(),
      file: file.value.trim(),
    };

    isEdit = false;
    editId = null;
  } else {
    let obj = {
      paperId: id,
      courseName: courseName.value,
      streamName: streamName.value,
      semesterNo: semesterNo.value,
      year: year.value.trim(),
      subject: subject.value.trim(),
      file: file.value.trim(),
    };
    db.push(obj);
  }

  localStorage.setItem("papersdb", JSON.stringify(db));

  uploadForm.reset();

  submitBtn.value = "Upload";
  display();
});

// DISPLAY TO UPLOADED DATA
function display() {
  let db = JSON.parse(localStorage.getItem("papersdb")) || [];

  let swiperWrapper = document.querySelector("#swiperWrapper");
  swiperWrapper.innerHTML = "";

  if (db.length === 0) {
    swiperWrapper.innerHTML = "Sorry! No Papers Found";
    return;
  }

  db.forEach((obj) => {
    let swiperSlide = document.createElement("div");
    swiperSlide.className = "swiper-slide";

    swiperSlide.innerHTML = `
      <div class="rounded-lg bg-amber-100 p-3 flex flex-col gap-2 sm:flex-row sm:gap-0  justify-between">
        <ul class="flex flex-col gap-2 text-md font-medium">
          <li>Course : ${obj.courseName}</li>
          <li>Branch : ${obj.streamName}</li>
          <li>Subject : ${obj.subject}</li>
          <li>Semester : ${obj.semesterNo}</li>
          <li>Year : ${obj.year}</li>
        </ul>
        <div class="inline-flex flex-col gap-2 sm:gap-0 justify-between">
          <a href="${obj.file}" target="_blank" class="text-center rounded-md px-5 py-1 text-lg text-white bg-lime-500 cursor-pointer hover:bg-lime-700 transition">
            <span>View</span> <i class="ri-eye-line"></i>
          </a>
          <button class="rounded-md px-5 py-1 text-lg text-white bg-sky-500 cursor-pointer hover:bg-sky-700 transition " onclick="update(${obj.paperId})">
            <span>Edit</span> <i class="ri-settings-5-line"></i>
          </button>
          <button class="rounded-md px-5 py-1 text-lg text-white bg-red-600 cursor-pointer hover:bg-red-700 transition" onclick="deletation(${obj.paperId})">
            <span>Delete</span> <i class="ri-delete-bin-line"></i>
          </button>
        </div>
      </div>
    `;

    swiperWrapper.appendChild(swiperSlide);
  });

  // refresh Swiper after DOM changes -> this thing done by r&d
  swiper.update();
}

display();

//  DELETE
function deletation(id) {
  let db = JSON.parse(localStorage.getItem("papersdb")) || [];

  let indexToRemove = db.findIndex((obj) => obj.paperId === id);

  if (confirm("Are You Sure to Delete It ?")) {
    db.splice(indexToRemove, 1);
  }
  localStorage.setItem("papersdb", JSON.stringify(db));
  display();
}

// UPDATE
function update(id) {
  let db = JSON.parse(localStorage.getItem("papersdb")) || [];

  let arrObj = db.find((obj) => obj.paperId === id);
//   console.log(arrObj);

  if (confirm("Are You Sure to Edit It ?")) {
    courseName.value = arrObj.courseName;
    streamName.value = arrObj.streamName;
    semesterNo.value = arrObj.semesterNo;
    year.value = arrObj.year;
    subject.value = arrObj.subject;
    file.value = arrObj.file;
  }

  submitBtn.value = "Update";

  isEdit = true;
  editId = id;
}
