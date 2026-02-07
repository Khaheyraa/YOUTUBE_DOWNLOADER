function downloadVideo() {
    let url = document.getElementById("videoUrl").value;
    let status = document.getElementById("status");

    if (url === "") {
        status.innerText = "Please enter a YouTube URL";
        status.style.color = "red";
        return;
    }

    status.innerText = "Downloading...";
    status.style.color = "black";

    fetch("/download", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: "url=" + encodeURIComponent(url)
    })
    .then(response => response.json())
    .then(data => {
        status.innerText = data.message;
        status.style.color = data.status === "success" ? "green" : "red";
    });
}
