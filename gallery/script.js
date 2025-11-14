function upDate(previewPic) {
    console.log("upDate triggered"); 
    console.log("Image src:", previewPic.src, "alt:", previewPic.alt);

    const displayDiv = document.getElementById("image");
    displayDiv.style.backgroundImage = `url('${previewPic.src}')`;

    displayDiv.textContent = previewPic.alt;
}

function undo() {
    console.log("undo triggered"); 

    const displayDiv = document.getElementById("image");
    displayDiv.style.backgroundImage = "url('')";
    displayDiv.textContent = "Hover over an image below to display here.";
}
