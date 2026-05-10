// =========================
// CREATE EVENT PAGE
// =========================

const fileInput =
document.getElementById("event-image");

const fileName =
document.getElementById("file-name");

if(fileInput){

    fileInput.addEventListener(
        "change",
        function(){

            if(fileInput.files.length > 0){

                fileName.textContent =
                "Selected: " +
                fileInput.files[0].name;

            }

        }
    );

}


// CREATE EVENT FORM

const form =
document.getElementById("eventForm");

if(form){

    const popup =
    document.getElementById("popup");

    form.addEventListener(
        "submit",
        function(event){

            event.preventDefault();

            popup.innerHTML =
            "Event Created Successfully!";

            popup.style.display = "block";

            setTimeout(function(){

                popup.style.display = "none";

            }, 3000);

            form.reset();

            if(fileName){

                fileName.textContent =
                "No image selected";

            }

        }
    );

}



// =========================
// REPORT PAGE
// =========================

const reportFile =
document.getElementById("report-file");

if(reportFile){

    reportFile.addEventListener(
        "change",
        function(){

            const fileNameText =
            document.getElementById("file-name");

            if(reportFile.files.length > 0){

                fileNameText.textContent =
                "Selected: " +
                reportFile.files[0].name;

            }

        }
    );

}


// REPORT FORM

const reportForm =
document.getElementById("reportForm");

if(reportForm){

    const popup =
    document.getElementById("popup");

    reportForm.addEventListener(
        "submit",
        function(event){

            event.preventDefault();

            popup.innerHTML =
            "Report Submitted Successfully!";

            popup.style.display = "block";

            setTimeout(function(){

                popup.style.display = "none";

            }, 3000);

            reportForm.reset();

            document.getElementById(
                "file-name"
            ).textContent =
            "No file selected";

        }
    );

}



// =========================
// EDIT PROFILE PAGE
// =========================

const editForm =
document.getElementById("editForm");

if(editForm){

    const popup =
    document.getElementById("popup");

    editForm.addEventListener(
        "submit",
        function(event){

            event.preventDefault();

            popup.innerHTML =
            "Profile Updated Successfully!";

            popup.style.display = "block";

            setTimeout(function(){

                popup.style.display = "none";

            }, 3000);

            editForm.reset();

        }
    );

}