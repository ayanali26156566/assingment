const studentData = localStorage.getItem("studentData") ? JSON.parse(localStorage.getItem("studentData")) : [];
const container = document.getElementById("studentDataContainer");
const noStudentMessage = document.getElementById("noStudentMessage");

// Show a friendly message if no data is available
if (studentData.length === 0) {
    noStudentMessage.classList.remove("hidden");
}

studentData.forEach(student => {
     container.innerHTML += `
    <div class="bg-white rounded-lg p-6 shadow-md mb-4">
      <h2 class="text-2xl font-bold mb-2">${student.name}</h2>
      <p class="text-gray-600 mb-1"><strong>Email:</strong> ${student.email}</p>
      <p class="text-gray-600"><strong>Course:</strong> ${student.course}</p>
    </div>
  `;
});
