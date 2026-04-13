const uploadSection=document.getElementById("uploadSection");
const liveSection=document.getElementById("liveSection");
const video=document.getElementById("video");
const resultImage=document.getElementById("resultImage");
const labelsDiv=document.getElementById("labels");

function showUpload(){
    uploadSection.classList.remove("hidden");
    liveSection.classList.add("hidden");
}

function showLive(){
    uploadSection.classList.add("hidden");
    liveSection.classList.remove("hidden");
    startCamera();
}

async function startCamera(){
    const stream=await navigator.mediaDevices.getUserMedia({video:true});
    video.srcObject=stream;
}

async function detectImage() {
    const file=document.getElementById("fileInput").files[0];
    if(!file){
        alert("Please select an image");
        return;
    }

    const formData=new FormData();
    formData.append("file",file);
    labelsDiv.innerText="Detecting......";
    const res=await fetch("/detect/",{
        method:"POST",
        body: formData
    });
    const data=await res.json();
    showResult(data);
}

async function captureFrame(){
    const canvas=document.createElement("canvas");
    canvas.width=video.videoWidth;
    canvas.height=video.videoHeight;
    const ctx=canvas.getContext("2d");
    ctx.drawImage(video,0,0);
    canvas.toBlob(async (blob)=>{
        const formData=new FormData();
        formData.append("file",blob,"frame.jpg");
        labelsDiv.innerText="Detecting.....";
        const res=await fetch("/detect/",{
            method:"POST",
            body:formData
        });
        const data=await res.json();
        showResult(data);
    },"image/jpeg");
}

function showResult(data){
    resultImage.src=data.image_url;
    resultImage.classList.remove("hidden");

    labelsDiv.innerHTML=`
    <p class="font-semibold">Detected:</p>
    ${data.labels.join(", ")}
    `;
}