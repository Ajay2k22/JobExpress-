function redirectNewJob() {
  fetch("/jobs", {
    method: "POST",
  }).then((res) => {
    console.log(res);
  });
}

function deleteProduct(id) {
  let result = confirm("Are you sure you want to delete this Job?");
  if (result) {
    fetch("/jobs/" + id, {
      method: "DELETE",
    })
      .then((res) => {
        if (res.ok) {
          // Redirect to /jobs after successful delete
          window.location.href = "/jobs";
        } else {
          alert("Failed to delete the jobs.");
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        alert("Error deleting the jobs.");
      });
  }
}

function onSearch() {
  const searchInput = document.getElementById("search").value;

  //   fetch("/jobs/search" + searchInput, {
  //     method: "GET",
  //   });
  if (searchInput != "") {
    window.location.href = "/jobs/search/" + searchInput;
  }
}
