 const img1 = document.getElementById("img1");
    const img2 = document.getElementById("img2");
    const video = document.getElementById("animation");
    const btn1 = document.getElementById("btn1");
    const btn2 = document.getElementById("btn2");
    const bgmusic = document.getElementById("bgmusic");


    // Step 1: Image 1 visible
    btn1.onclick = () => {
      img1.classList.add("hidden");
      document.getElementById("heading1").style.display = "none";
      setTimeout(() => {
        img1.style.display = "none";
        video.classList.add("visible");
        video.style.display = "block";
        document.getElementById("heading2").style.display = "block";
        video.play();
      }, 1000);
      btn1.style.display = "none";

      video.onended = () => {
        btn2.style.display = "block";
      };
    };

    // Step 2: After video
    btn2.onclick = () => {
      video.classList.add("hidden");
      document.getElementById("heading2").style.display = "none";
      setTimeout(() => {
        video.style.display = "none";
        // Show heading, gif, and result image/video
        document.getElementById("heading3").style.display = "block";
        document.getElementById("result-gif").style.display = "block";
        const resultContainer = document.getElementById("result-container");
        document.getElementById("img2").classList.add("visible");
        if(document.getElementById("video2")) document.getElementById("video2").classList.add("visible");
        resultContainer.style.display = "flex";
        btn2.style.display = "none";
      }, 1000);
    };

    // OPTIONAL: If music doesn't auto-play on some browsers
    document.body.addEventListener("click", () => {
      bgmusic.play();
    }, { once: true });